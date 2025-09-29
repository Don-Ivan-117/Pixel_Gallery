import Alejandra from "../assets/img/Alejandra.webp";
import AlejandraBlue from '../assets/img/Alejandra_blue.webp';
import AlejandraYellow from '../assets/img/Ale_yellow.webp';
import Bunny from '../assets/img/bunny.webp';
import ChillFish from '../assets/img/chill_fish.webp';
import Church from '../assets/img/church.webp';
import ChurchEvening from '../assets/img/church_evening.webp';
import CinnabunExport from '../assets/img/CinnabunExport.webp';
import Deer from '../assets/img/deer.webp';
import DogRamen from '../assets/img/dog_ramen.webp';
import DripChicken from '../assets/img/drip_chicken.webp';
import Emma from '../assets/img/Emma.webp';
import Emma_rose from '../assets/img/Emma_rose.webp';
import FlowerDog from '../assets/img/flower_dog.webp';
import Flowers from '../assets/img/flowers.webp';
import IntrigingBunny from '../assets/img/intriging_bunny.webp';
import LoadCat from '../assets/img/load_cat.webp';
import LovelyCat from '../assets/img/lovely_cat.webp';
import Parrot from '../assets/img/parrot.webp';
import SadCat from '../assets/img/sad_cat.webp';
import TongueDog from '../assets/img/tongue_dog.webp';

import type { Artwork } from "../types";

export const artWork: Artwork[] = [
    { 
        id: 1,
        description: "Y las sombras que apenas se muestran significarán más, incluso más que las luces que están donde no pertenecen.",
        descriptionEn: "And the shadows that barely appear will mean more, even more than the lights that shine where they don't belong.",
        title: "Alejandra V.V",
        img: Alejandra,
        primaryColor: "#eb1740",
        yearCreation: "2025",
        colors: ['#05173D', '#9B173F', '#EB1740', '#EEEEEE'],
        alternativePalette: [
            {
                img: AlejandraBlue,
                colors: ['#565788', '#2c2c2c', '#202020', '#6f6f6f', '#EEEEEE']
            },
            {
                img: AlejandraYellow,
                colors: ['#feae34', '#733e39', '#a22633', '#5a6988', '#EEEEEE']
            }
        ]
    },
    { 
        id: 2,
        description: "Un par de zapatos que no son míos, pero que espero con ansias poder llenar algún día.",
        descriptionEn: "A pair of shoes that aren't mine, but that I eagerly hope to fill someday.",
        title: "Drip Chicken",
        img: DripChicken,
        primaryColor: "#ffdc4d",
        yearCreation: "2025",
        colors: ['#1B7A3F', '#98CC50', '#F23337', '#FED846']
    },
    { 
        id: 3,
        description: "La luz tenue acaricia su silueta, pero guarda sus intenciones en secreto.",
        descriptionEn: "The soft light caresses its silhouette, yet hides its true intentions in secrecy.",
        title: "Bunning",
        img: IntrigingBunny,
        primaryColor: "#f5f5f5",
        yearCreation: "2025",
        colors: ['#070707', '#0D0D0D', '#373737', '#ECECEC']
    },
    { 
        id: 4,
        description: "Habito mayormente en lugares que no existen y en sueños que aún no despiertan.",
        descriptionEn: "I dwell mostly in places that don't exist, and in dreams that have yet to awaken.",
        title: "Loading Cat",
        img: LoadCat,
        primaryColor: "#fa6332",
        yearCreation: "2025",
        colors: ['#331E50', '#A63725', '#D68E49', '#FA6332']
    },
    { 
        id: 5,
        description: "Suspira canciones de amor que nadie escucha, pero cuyo eco permanece en el aire.",
        descriptionEn: "It sighs love songs no one hears, yet their echo lingers in the air.",
        title: "Lovely Cat",
        img: LovelyCat,
        primaryColor: "#55173d",
        yearCreation: "2025",
        colors: ['#19173D', '#2D173D', '#FF074E', '#FD8CA0']
    },
    { 
        id: 6,
        description: "Una mirada intensa, arrepentida del pasado, sin ojos para el futuro y, sobre todo, con los pies en la tierra.",
        descriptionEn: "An intense gaze, regretful of the past, blind to the future, and above all, firmly grounded.",
        title: "Sad Cat",
        img: SadCat,
        primaryColor: "#fd8ca0",
        yearCreation: "2025",
        colors: ['#05173D', '#73173D', '#FF074E', '#FD8CA0']
    },
    { 
        id: 7,
        description: "Mira al mundo, saca la lengua y se ríe de todos, incluso de sí mismo.",
        descriptionEn: "It stares at the world, sticks out its tongue, and laughs at everyone — even itself.",
        title: "Blehhh",
        img: TongueDog,
        primaryColor: "#e19743",
        yearCreation: "2025",
        colors: ['#170D20', '#474757', '#68293E', '#E19743']
    },
    { 
        id: 8,
        description: "Una luz recae sobre la superficie, revelando los matices de los que estamos hechos.",
        descriptionEn: "A light falls upon the surface, revealing the shades that make up who we are.",
        title: "Emma Myers",
        img: Emma,
        primaryColor: "#234975",
        yearCreation: "2025",
        colors: ['#002859', '#234975', '#68aed4', '#fafdff'],
        alternativePalette : [
            {
                img: Emma_rose,
                colors: ["#ff2674", "#ff80a4", "#ffb3c8", "#ffe8d8"]
            }
        ]
    },
    { 
        id: 9,
        description: "Y frente al creador que lo es todo, haremos una promesa: querernos toda la vida, en la riqueza y en la pobreza.",
        descriptionEn: "And before the creator who is everything, we will make a promise: to love each other for life, in wealth and in poverty.",
        title: "Sunday Promise",
        img: Church,
        primaryColor: "#63a3eb",
        yearCreation: "2025",
        colors: ['#b33245', '#63a3eb', '#ec8cba', '#ede0a7'],
        alternativePalette: [
            {
                img: ChurchEvening,
                colors: ["#8d697a", "#ffaa5e", "#d08159", "#203c56"]
            }
        ]
    },
    { 
        id: 10,
        description: "Respira solo para quedarse sin aliento; en esos momentos no necesita el aire para vivir, lo necesita para demostrar que está vivo.",
        descriptionEn: "It breathes only to lose its breath; in those moments, it doesn't need air to live, but to prove it is alive.",
        title: "Singing Bunny",
        img: Bunny,
        primaryColor: "#332a2f",
        yearCreation: "2024",
        colors: ['#332A2F', '#464C52', '#A08662', '#FEF3C0']
    },
    { 
        id: 11,
        description: "¿Cuál es la prisa cuando nadie te necesita? La marea sigue su ritmo, y yo el mío.",
        descriptionEn: "What's the rush when no one needs you? The tide keeps its rhythm, and I keep mine.",
        title: "Chill Fish",
        img: ChillFish,
        primaryColor: "#3d7fb1",
        yearCreation: "2024",
        colors: ['#3D7FB1', '#AB5430', '#FC8810', '#AFA08A']
    },
    { 
        id: 12,
        description: "Si pudiera seguir subestimando el tiempo de cada tarea, dejaría que el reloj continuara burlándose de mí.",
        descriptionEn: "If I could keep underestimating the time each task takes, I'd let the clock go on mocking me.",
        title: "Hmmm...",
        img: CinnabunExport,
        primaryColor: "#d7cab3",
        yearCreation: "2024",
        colors: ['#664F36', '#8A6B49', '#D7CAB3', '#DFD5C5']
    },
    { 
        id: 13,
        description: "Has pasado por las adversidades de la guerra, y aun así, no tienes nada que mostrar.",
        descriptionEn: "You've endured the hardships of war, and yet, you have nothing to show for it.",
        title: "Wilds",
        img: Deer,
        primaryColor: "#414263",
        yearCreation: "2024",
        colors: ['#414263', '#734F4E', '#DAB1F2', '#F1E5F6']
    },
    { 
        id: 14,
        description: "Quizá no era lo que esperaba, pero no podría estar más satisfecho.",
        descriptionEn: "Perhaps it wasn't what I expected, but I couldn't be more satisfied.",
        title: "Dog Ramen’t",
        img: DogRamen,
        primaryColor: "#6c475c",
        yearCreation: "2024",
        colors: ['#6C475C', '#EFC19F', '#FDD4B6', '#F6F6F6']
    },
    { 
        id: 15,
        description: "No tiene precio, pero lleva toda la intención del mundo.",
        descriptionEn: "It has no price, but carries all the intention in the world.",
        title: "Dog Gratitude",
        img: FlowerDog,
        primaryColor: "#fff9e4",
        yearCreation: "2024",
        colors: ['#5B0C66', '#B89881', '#FCD4B7', '#FFF9E4']
    },
    { 
        id: 16,
        description: "Nacimos de la misma tierra y, aunque ahora no seamos más que uno y lo mismo, florecemos de formas distintas.",
        descriptionEn: "We were born from the same soil, and though we are one and the same, we bloom in different ways.",
        title: "Twin Blooms",
        img: Flowers,
        primaryColor: "#3a6e96",
        yearCreation: "2024",
        colors: ['#3A6E96', '#6F805C', '#F6AF2A', '#E9E6E1']
    },
    { 
        id: 17,
        description: "Debajo del sombrero hay un hombre muy ranchero, que, con o sin dinero, respeta al mundo entero.",
        descriptionEn: "Beneath the hat is a true ranchero, who, with or without money, respects the entire world.",
        title: "Hat Parrot",
        img: Parrot,
        primaryColor: "#bfb78f",
        yearCreation: "2024",
        colors: ['#5F6A31', '#B3AE54', '#BFB78F', '#FBFCE7']
    }
];
