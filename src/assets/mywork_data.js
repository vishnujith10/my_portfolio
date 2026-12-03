import project1_img from '../assets/calora-home.png'
import project2_img from '../assets/begreen.png'
import project3_img from '../assets/pizza.png'

const toSortedGallery = (modules) =>
    Object.keys(modules)
        .sort()
        .map((key) => modules[key]);

const caloraImages = toSortedGallery(
    import.meta.glob('./calora/*.{png,jpg,jpeg,webp,svg}', {
        eager: true,
        import: 'default',
    })
);

const begreenImages = toSortedGallery(
    import.meta.glob('./begreen/*.{png,jpg,jpeg,webp,svg}', {
        eager: true,
        import: 'default',
    })
);

const pizzaImages = toSortedGallery(
    import.meta.glob('./pizza/*.{png,jpg,jpeg,webp,svg}', {
        eager: true,
        import: 'default',
    })
);

const mywork_data = [
    {
        w_no:1,
        w_name:"Calora",
        w_img:project1_img,
        w_desc:"AI-Integrated Calorie Tracking App with hydration, weight, sleep tracking features",
        demo_link:"https://expo.dev/accounts/vishnu242552/projects/calora/builds/e433fe84-2289-4673-abfb-228cd8f9623a",
        code_link:"",
        w_fit: "contain",
        w_gallery: caloraImages
    },
    {
        w_no:2,
        w_name:"BeGreen",
        w_img:project2_img,
        w_desc:"Live D2C E-commerce Platform for Microgreens Business",
        demo_link:"https://be-green-beta.vercel.app/",
        code_link:"",
        w_gallery: begreenImages
    },
     {
        w_no:3,
        w_name:"Pizza Delivery",
        w_img:project3_img,
        w_desc:"A simple pizza delivery website developed using  mernstack.",
        demo_link:"",
        code_link:"",
        w_gallery: pizzaImages
    },
]

export default mywork_data;