import { Bowman } from '../heroes.js';
import { Team } from '../app.js';

test ('should be add', () => {
    let team = new Team()
    team.add(new Bowman('Ivan'))
    expect(team.toArray()).toEqual([{
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Ivan",
        type: "Bowman",
    }])

})

test ('should be addAll', () => {
    let team = new Team()
    team.addAll(new Bowman('Boris'))
    expect(team.toArray()).toEqual([{
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: "Boris",
        type: "Bowman",
    }])
})

test ('should be wrong', () => {
    let team = new Team();
    team.add(new Bowman('Nick'))
    expect(function() {
        team.add(new Bowman('Nick'));
    }).toThrow(new Error("Hero is already exists"));
})
