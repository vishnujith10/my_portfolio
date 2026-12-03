import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './MyWork.css'
import '../shared/Background.css'
import mywork_data from '../../assets/mywork_data'

const MyWork = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const activeCardRef = useRef(null);

  useEffect(() => {
    const handleClickOutsideCard = (event) => {
      if (activeProjectIndex === null || lightbox !== null) return;
      if (activeCardRef.current && !activeCardRef.current.contains(event.target)) {
        setActiveProjectIndex(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutsideCard);
    return () => {
      document.removeEventListener('mousedown', handleClickOutsideCard);
    };
  }, [activeProjectIndex, lightbox]);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event) => {
      const gallery = mywork_data[lightbox.projectIndex]?.w_gallery || [];
      if (event.key === 'Escape') {
        setLightbox(null);
        setActiveProjectIndex(null);
      } else if (event.key === 'ArrowRight' && gallery.length > 0) {
        setLightbox((prev) => prev && {
          ...prev,
          imageIndex: (prev.imageIndex + 1) % gallery.length,
        });
      } else if (event.key === 'ArrowLeft' && gallery.length > 0) {
        setLightbox((prev) => prev && {
          ...prev,
          imageIndex: (prev.imageIndex - 1 + gallery.length) % gallery.length,
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  const handleCardClick = (index, hasGallery) => {
    if (!hasGallery) {
      setActiveProjectIndex(null);
      return;
    }
    setActiveProjectIndex(index);
  };

  const handleThumbClick = (event, projectIndex, imageIndex) => {
    event.stopPropagation();
    setActiveProjectIndex(projectIndex);
    setLightbox({ projectIndex, imageIndex });
  };

  const closeLightboxAndGallery = () => {
    setLightbox(null);
    setActiveProjectIndex(null);
  };

  const handlePrevImage = (event) => {
    event.stopPropagation();
    if (!lightbox) return;
    const gallery = mywork_data[lightbox.projectIndex]?.w_gallery || [];
    if (gallery.length === 0) return;
    setLightbox({
      ...lightbox,
      imageIndex: (lightbox.imageIndex - 1 + gallery.length) % gallery.length,
    });
  };

  const handleNextImage = (event) => {
    event.stopPropagation();
    if (!lightbox) return;
    const gallery = mywork_data[lightbox.projectIndex]?.w_gallery || [];
    if (gallery.length === 0) return;
    setLightbox({
      ...lightbox,
      imageIndex: (lightbox.imageIndex + 1) % gallery.length,
    });
  };

  const activeGallery = lightbox ? mywork_data[lightbox.projectIndex]?.w_gallery || [] : [];
  const activeProjectName = lightbox ? mywork_data[lightbox.projectIndex]?.w_name || 'Project' : '';

  return (
    <div id='work' className='mywork'>
      <div className="diagonal-bg"></div>
      <div className="mywork_title">
        <h1>My Latest Work</h1>
      </div>
      <div className="mywork_container">
        {mywork_data.map((work, index) => {
          const hasGallery = Array.isArray(work.w_gallery) && work.w_gallery.length > 0;
          const isActive = activeProjectIndex === index;

          return (
            <div
              key={index}
              ref={isActive ? activeCardRef : null}
              className={`work_item ${hasGallery ? 'has_gallery' : ''} ${isActive ? 'active' : ''}`}
              onClick={() => handleCardClick(index, hasGallery)}
            >
              <div className={`work_image_wrapper ${work.w_fit === 'contain' ? 'contain_fit' : ''}`}>
                <img src={work.w_img} alt={work.w_name || "Project image"} />
              </div>

              {hasGallery && (
                <div className="work_thumbnails_collapse">
                  <div className="work_thumbnails_inner">
                    <div className="work_thumbnails" aria-label={`${work.w_name} screenshots`}>
                      {work.w_gallery.map((imgSrc, imgIndex) => (
                        <button
                          key={imgIndex}
                          type="button"
                          className={`work_thumb_btn ${
                            lightbox &&
                            lightbox.projectIndex === index &&
                            lightbox.imageIndex === imgIndex
                              ? 'selected'
                              : ''
                          }`}
                          onClick={(e) => handleThumbClick(e, index, imgIndex)}
                          aria-label={`View ${work.w_name} image ${imgIndex + 1}`}
                        >
                          <img src={imgSrc} alt={`${work.w_name} preview ${imgIndex + 1}`} decoding="async" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="work_info">
                <div className="work_header">
                  <h3 className="work_name">{work.w_name}</h3>
                  {work.demo_link && (
                    <a
                      href={work.demo_link}
                      className="work_view_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View
                    </a>
                  )}
                </div>
                <p className="work_description">{work.w_desc}</p>
                {work.code_link && (
                  <a
                    href={work.code_link}
                    className="source_button"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Source Code
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {lightbox && activeGallery.length > 0 && createPortal(
        <div
          className="lightbox_overlay"
          onClick={closeLightboxAndGallery}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProjectName} image preview`}
        >
          {activeGallery.length > 1 && (
            <button
              type="button"
              className="lightbox_arrow lightbox_prev"
              onClick={handlePrevImage}
              aria-label="Previous image"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <img
            src={activeGallery[lightbox.imageIndex]}
            alt={`${activeProjectName} screenshot ${lightbox.imageIndex + 1}`}
            className="lightbox_image"
            onClick={(e) => e.stopPropagation()}
          />

          {activeGallery.length > 1 && (
            <button
              type="button"
              className="lightbox_arrow lightbox_next"
              onClick={handleNextImage}
              aria-label="Next image"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>,
        document.body
      )}
    </div>
  )
}

export default MyWork
