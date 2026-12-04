
import prisma from '../libs/prismaclient.js'
import { faker } from '@faker-js/faker'


const sportswearCategories = [
    'Felpe & Hoodie',
    'T-Shirt Tecniche',
    'Pantaloni & Joggers',
    'Shorts Sportivi',
    'Giacche Windbreaker',
    'Leggings & Compression',
    'Accessori Training',
]

async function main() {
    // creazione di 5 categorie univoche coerenti con SportsWear tramite faker
    const categoriesData = faker.helpers
        .arrayElements(sportswearCategories, 5)
        .map((name) => ({
            name,
        }))

    console.log(categoriesData)

    await prisma.category.createMany({
        data: categoriesData,
    })

    const categories = await prisma.category.findMany()
    console.log('Categorie nel DB:', categories)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })