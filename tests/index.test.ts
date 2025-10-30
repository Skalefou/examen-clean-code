import {BRELAN_SCORE, yams} from "../src/index";


describe("Jeu de yams", () => {
    test("doit retourner 'Brelan' quand seulement trois dés ont la même valeur", () => {
        expect(yams([[1, 1, 1, 4, 5]])).toBe(BRELAN_SCORE);
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe(BRELAN_SCORE);
        expect(yams([[2, 2, 2, 3, 4]])).toBe(BRELAN_SCORE);
        expect(yams([[3, 3, 3, 3, 5]])).not.toBe(BRELAN_SCORE);
    });
});
