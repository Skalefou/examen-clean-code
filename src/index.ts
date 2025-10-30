export const BRELAN_SCORE = 28;
export const CARRE_SCORE = 35;
export const FULL_SCORE = 30;
export const GRANDE_SUITE_SCORE = 40;
export const YAMS_SCORE = 50;

export const isStrictelySameDice = (roll: number[], numberOfDice: number): boolean => {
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
        const selectedFigure: { [key: string]: boolean } = {
            "Brelan": false,
            "Carre": false,
            "Full": false,
            "Grande Suite": false,
            "Yams": false,
        }

    const scores = rolls.map(roll => {
        if (isStrictelySameDice(roll, 3) && isStrictelySameDice(roll, 2) && !selectedFigure["Full"]) {
            selectedFigure["Full"] = true;
            return FULL_SCORE;
        }
        if (isStrictelySameDice(roll, 3) && !selectedFigure["Brelan"]) {
            selectedFigure["Brelan"] = true;
            return BRELAN_SCORE;
        }
        if (isStrictelySameDice(roll, 4) && !selectedFigure["Carre"]) {
            selectedFigure["Carre"] = true;
            return CARRE_SCORE;
        }
        if (isStrictelySameDice(roll, 5) && !selectedFigure["Yams"]) {
            selectedFigure["Yams"] = true;
            return YAMS_SCORE;
        }
        if ((roll.sort().toString() === [1, 2, 3, 4, 5].toString() || roll.sort().toString() === [2, 3, 4, 5, 6].toString())
            && !selectedFigure["Grande Suite"]) {
            selectedFigure["Grande Suite"] = true;
            return GRANDE_SUITE_SCORE;
        }

        return roll.reduce((total, n) => total + n, 0);
    });

    return scores.reduce((total, n) => total + n, 0);
}
