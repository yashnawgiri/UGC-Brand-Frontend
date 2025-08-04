export interface Brand {
    id: number;
    email: string;
    name: string;
    phone?: string;
    logo?: string;
    homeUrl?: string;
    fbAuthToken?: string;
    createdAt: Date;
    updatedAt: Date;
    category?: string;
    description?: string;
    instagramProfile?: InstagramProfile;
}

export interface InstagramProfile {
    id: string;
    username: string;
    name?: string;
    profilePicture?: string;
    followers?: number;
    bio?: string;
    website?: string;
    mediaCount?: number;
    facebookPageId?: string;
    facebookPageName?: string;
    businessAccountId?: string;
    tokenExpiry?: Date;
    tokenType?: string;
}
