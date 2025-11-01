
export enum Page {
    Home = 'Home',
    Community = 'Community',
    Members = 'Members',
}

export interface Recipe {
    title: string;
    description: string;
    ingredients: string[];
    instructions: string[];
    image_prompt: string;
}

export interface CommunityDish {
    id: number;
    title: string;
    imageUrl: string;
    author: string;
    authorAvatar: string;
}

export interface Member {
    id: number;
    name: string;
    avatarUrl: string;
    dishesCreated: number;
    bio: string;
}
