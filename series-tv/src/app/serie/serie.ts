export class Serie {

    id: number;
    name: string;
    channel: string;
    seasons: string;
    description: string;
    webpage: string;
    poster: number;

    constructor(id: number, name: string, channel: string, seasons: string, description: string, webpage: string, poster: number) {
        this.id = id;
        this.name = name;
        this.channel = channel;
        this.seasons = seasons;
        this.description = description;
        this.webpage = webpage;
        this.poster = poster;
    }
}
