import Alejandra from "../assets/img/Alejandra.webp";
import AlejandraBlue from '../assets/img/Alejandra_blue.webp';
import Bunny from '../assets/img/bunny.webp';
import ChillFish from '../assets/img/chill_fish.webp';
import Church from '../assets/img/church.webp';
import CinnabunExport from '../assets/img/CinnabunExport.webp';
import Deer from '../assets/img/deer.webp';
import DogRamen from '../assets/img/dog_ramen.webp';
import DripChicken from '../assets/img/drip_chicken.webp';
import Emma from '../assets/img/Emma.webp';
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
        description: "Un brindis por todas las malas decisiones que nos hicieron sentir vivos.",
        title: "Alejandra V.V",
        img: Alejandra,
        primaryColor: "#eb1740",
        yearCreation: "2025",
        colors: ['#05173D', '#9B173F', '#EB1740', '#EEEEEE'],
        alternativePalette : [
        {
            img: AlejandraBlue,
            colors: ['#565788', '#2c2c2c', '#202020', '#6f6f6f', '#EEEEEE']
        }
        ]
    },
    { 
        id: 2,
        description: "Un par de zapatos que no son míos, pero me quedan; lo imperfecto también puede ser destino.",
        title: "Drip Chicken",
        img: DripChicken,
        primaryColor: "#ffdc4d",
        yearCreation: "2025",
        colors: ['#1B7A3F', '#98CC50', '#F23337', '#FED846']
    },
    { 
        id: 3,
        description: "La luz tenue acaricia su silueta, pero guarda sus intenciones en secreto.",
        title: "Bunning",
        img: IntrigingBunny,
        primaryColor: "#f5f5f5",
        yearCreation: "2025",
        colors: ['#070707', '#0D0D0D', '#373737', '#ECECEC']
    },
    { 
        id: 4,
        description: "Habito mayormente en lugares que no existen, y en sueños que aún no despiertan.",
        title: "Loading cat",
        img: LoadCat,
        primaryColor: "#fa6332",
        yearCreation: "2025",
        colors: ['#331E50', '#A63725', '#D68E49', '#FA6332']
    },
    { 
        id: 5,
        description: "Suspira canciones de amor que nadie escucha, pero el eco se queda en el aire.",
        title: "Lovely Cat",
        img: LovelyCat,
        primaryColor: "#55173d",
        yearCreation: "2025",
        colors: ['#19173D', '#2D173D', '#FF074E', '#FD8CA0']
    },
    { 
        id: 6,
        description: "Una mirada intensa, arrepentida del pasado y sin ojos para el futuro.",
        title: "Sad Cat",
        img: SadCat,
        primaryColor: "#fd8ca0",
        yearCreation: "2025",
        colors: ['#05173D', '#73173D', '#FF074E', '#FD8CA0']
    },
    { 
        id: 7,
        description: "Mira al mundo, saca la lengua y se ríe de todos, incluso de sí mismo.",
        title: "Blehhh",
        img: TongueDog,
        primaryColor: "#e19743",
        yearCreation: "2025",
        colors: ['#170D20', '#474757', '#68293E', '#E19743']
    },
    { 
        id: 8,
        description: "Silenciosa y etérea, habla con los ojos en un lenguaje que no necesita palabras.",
        title: "Emma Myers",
        img: Emma,
        primaryColor: "#234975",
        yearCreation: "2025",
        colors: ['#002859', '#234975', '#68aed4', '#fafdff']
    },
    { 
        id: 9,
        description: "Frente a Dios haremos una promesa que hasta el cielo querrá escuchar.",
        title: "Sunday Promise",
        img: Church,
        primaryColor: "#63a3eb",
        yearCreation: "2025",
        colors: ['#b33245', '#63a3eb', '#ec8cba', '#ede0a7']
    },
    { 
        id: 10,
        description: "Respira solo para quedarse sin aliento, como si el aire fuera recuerdo.",
        title: "Singing Bunny",
        img: Bunny,
        primaryColor: "#332a2f",
        yearCreation: "2024",
        colors: ['#332A2F', '#464C52', '#A08662', '#FEF3C0']
    },
    { 
        id: 11,
        description: "¿Cuál es la prisa cuando nadie te necesita? La marea sigue su ritmo, y yo el mío.",
        title: "Chill Fish",
        img: ChillFish,
        primaryColor: "#3d7fb1",
        yearCreation: "2024",
        colors: ['#3D7FB1', '#AB5430', '#FC8810', '#AFA08A']
    },
    { 
        id: 12,
        description: "Una vez más el tiempo fue subestimado; el reloj ríe, yo solo suspiro.",
        title: "Hmmm...",
        img: CinnabunExport,
        primaryColor: "#d7cab3",
        yearCreation: "2024",
        colors: ['#664F36', '#8A6B49', '#D7CAB3', '#DFD5C5']
    },
    { 
        id: 13,
        description: "Al menos soy alguien importante en un campo de flores que me escucha rezar.",
        title: "Wilds",
        img: Deer,
        primaryColor: "#414263",
        yearCreation: "2024",
        colors: ['#414263', '#734F4E', '#DAB1F2', '#F1E5F6']
    },
    { 
        id: 14,
        description: "Quizá no era lo que esperaba, pero no podría estar más satisfecho.",
        title: "Dog Ramen’t",
        img: DogRamen,
        primaryColor: "#6c475c",
        yearCreation: "2024",
        colors: ['#6C475C', '#EFC19F', '#FDD4B6', '#F6F6F6']
    },
    { 
        id: 15,
        description: "No tiene precio, pero lleva toda la intención del mundo.",
        title: "Dog Gratitude",
        img: FlowerDog,
        primaryColor: "#fff9e4",
        yearCreation: "2024",
        colors: ['#5B0C66', '#B89881', '#FCD4B7', '#FFF9E4']
    },
    { 
        id: 16,
        description: "Nacimos de la misma tierra, pero florecemos de forma distinta.",
        title: "Twin Blooms",
        img: Flowers,
        primaryColor: "#3a6e96",
        yearCreation: "2024",
        colors: ['#3A6E96', '#6F805C', '#F6AF2A', '#E9E6E1']
    },
    { 
        id: 17,
        description: "Debajo del sombrero hay un hombre muy ranchero, y su canto llena el aire.",
        title: "Hat Parrot",
        img: Parrot,
        primaryColor: "#bfb78f",
        yearCreation: "2024",
        colors: ['#5F6A31', '#B3AE54', '#BFB78F', '#FBFCE7']
    }
];
