import {BRELAN_SCORE, CARRE_SCORE, yams} from "../src/index";


describe("Jeu de yams", () => {
    test("doit retourner '28' quand seulement trois dés ont la même valeur (Brelan)", () => {
        expect(yams([[1, 1, 1, 4, 5]])).toBe(BRELAN_SCORE);
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe(BRELAN_SCORE);
        expect(yams([[2, 2, 2, 3, 4]])).toBe(BRELAN_SCORE);
        expect(yams([[3, 3, 3, 3, 5]])).not.toBe(BRELAN_SCORE);
    });

    test("Doit retoruner '35' quand quatre dés ont la même valeur (Carré)", () => {
        expect(yams([[1, 1, 1, 1, 5]])).toBe(CARRE_SCORE);
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe(CARRE_SCORE);
        expect(yams([[2, 2, 2, 3, 2]])).toBe(CARRE_SCORE);
        expect(yams([[3, 3, 1, 3, 1]])).not.toBe(CARRE_SCORE);
    });
});
