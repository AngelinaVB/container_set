export default class Character {
    constructor(name, type, attack, defence) {
        if (typeof name !== 'string') {
            throw new Error('The name must be a string');
        }
        if (name.length < 2 || name.length > 10) {
            throw new Error('Name is too short / long');
        }

        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
        this.attack = attack;
        this.defence = defence;
    }

    levelUp() {
        if (this.health <= 0) {
            throw new Error('It is impossible to level up a dead player')
        };

        this.level = this.level + 1;
        this.attack = (this.attack / 100) * 20;
        this.defence = (this.defence / 100) * 20;
        this.health = 100;
    }

    damage(points) {
        if (this.health > 0) {
            this.health -= points * (1 - this.defence / 100)
        }
    }
}

export class Bowman extends Character{
    constructor(name) {
        super(name, 'Bowman', 25, 25);
    }
}

export class Swordsman extends Character{
    constructor(name) {
        super(name, 'Swordsman', 40, 10);
    }
}

export class Magician extends Character{
    constructor(name) {
        super(name, 'Magician', 10, 40);
    }
}

export class Daemon extends Character{
    constructor(name) {
        super(name, 'Daemon', 10, 40);
    }
}

export class Undead extends Character{
    constructor(name) {
        super(name, 'Undead', 25, 25);
    }
}

export class Zombie extends Character{
    constructor(name) {
        super(name, 'Zombie', 40, 10);
    }
}