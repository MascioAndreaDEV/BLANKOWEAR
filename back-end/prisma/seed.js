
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


    //clear previous data

await prisma.wear.deleteMany()
await prisma.category.deleteMany()


    // creazione di 5 categorie univoche coerenti con SportsWear tramite faker
    const categoriesData = faker.helpers
        .arrayElements(sportswearCategories, 5)
        .map((name) => ({
            name,
        }))


    await prisma.category.createMany({
        data: categoriesData,
    })

    const categories = await prisma.category.findMany()
    console.log('Categorie nel DB:', categories)

    //Crezione di più prodotti (10)
    const sportsWearproducts = [];
    for (let index= 0; index < 10; index++) {
        sportsWearproducts.push({
            name: faker.lorem.words({min:1, max: 4}),
            slug: `${faker.string.numeric(5)}${index}`,
            sku: `${faker.string.numeric(5)}${index}`,
            description : faker.lorem.paragraphs({min:1, max:3}),
            price: faker.commerce.price({ min: 20, max: 150, dec: 2 }),
            size: faker.helpers.arrayElement(['XS', 'S', 'M', 'L', 'XL']),
            color: faker.color.human(),
            isActive: faker.datatype.boolean(),
            categoryId: faker.helpers.arrayElement(categories).id
        })
 }
 
 //insert
 await prisma.wear.createMany({
    data: sportsWearproducts
 })
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })