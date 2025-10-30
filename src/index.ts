export const BRELAN_SCORE = 28;
export const CARRE_SCORE = 35;
export const FULL_SCORE = 30;
export const GRANDE_SUITE_SCORE = 40;
export const YAMS_SCORE = 50;

const isStrictelySameDice = (roll: number[], numberOfDice: number): boolean => {
    const counts = new Map();
    for (const de of roll) {
        counts.set(de, (counts.get(de) || 0) + 1);
    }

    for (const count of counts.values()) {
        if (count === numberOfDice) {
            return true;
        }
    }
    return false;
}

export const yams = (rolls: number[][]): number => {
    const scores = rolls.map(roll => {
        if (isStrictelySameDice(roll, 3) && isStrictelySameDice(roll, 2)) {
            return FULL_SCORE;
        }
        if (isStrictelySameDice(roll, 3)) {
            return BRELAN_SCORE;
        }
        if (isStrictelySameDice(roll, 4)) {
            return CARRE_SCORE;
        }
        if (isStrictelySameDice(roll, 5)) {
            return YAMS_SCORE;
        }
        if (roll.sort().toString() === [1, 2, 3, 4, 5].toString() || roll.sort().toString() === [2, 3, 4, 5, 6].toString()) {
            return GRANDE_SUITE_SCORE;
        }

        return roll.reduce((total, n) => total + n, 0);
    });

    return scores.reduce((total, n) => total + n, 0);
}

console.log(yams([[1, 1, 1, 4, 5]]));