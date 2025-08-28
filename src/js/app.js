// TODO: write your code here

export class Team {
    constructor() {
        this.members = new Set();
    }

    add(user) {

        if (!this.toArray(this.members)
            .find(item => (item.type === user.type && item.name === user.name))) {
            this.members.add(user);
        } 
        else {throw new Error("Hero is already exists");
          
        }
    }

    addAll(...users) {
        for (let user of users) {
            this.add(user);
        }
    }

    toArray() {
        return Array.from(this.members);
    }
}



import sum from './basic';
import { Bowerman } from './heroes';

let sum = new Team();
sum.add(new Bowerman('John'));
console.log(sum.toArray());