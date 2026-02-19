export interface Book {
    id: string;
    title: string;
    author: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export const books: Book[] = [
    {
        id: '1',
        title: 'The Moon-Cheese Mystery',
        author: 'Luna Star-Gazer',
        description: 'A little mouse dreams of finding out if the moon is really made of cheese. Join him on a rocket built from crackers!',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
        category: 'Adventure'
    },
    {
        id: '2',
        title: 'The Dragon Who Only Ate Broccoli',
        author: 'Barnaby Green',
        description: 'Draco isn\'t like other dragons. He hates gold and fire, but he absolutely loves his vegetables!',
        price: 12.50,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
        category: 'Fantasy'
    },
    {
        id: '3',
        title: 'The Sleepy Cloud\'s Day Off',
        author: 'Wendy Whimsy',
        description: 'What happens when the rain clouds decide to take a nap? A sun-filled adventure with a very confused rainbow.',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
        category: 'Bedtime'
    },
    {
        id: '4',
        title: 'Professor Paws\' Flying Library',
        author: 'Cecil Scribble',
        description: 'A brilliant cat flies his library around the world to deliver books to children in the most remote places.',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
        category: 'Education'
    }
];
