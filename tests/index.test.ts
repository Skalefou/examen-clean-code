import { yams } from "../src/index";

describe("Jeu de yams", () => {
    test("doit retourner 'Brelan' quand seulement trois dés ont la même valeur", () => {
        expect(yams([[1, 1, 1, 4, 5]])).toBe("Brelan");
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe("Brelan");
        expect(yams([[2, 2, 2, 3, 4]])).toBe("Brelan");
        expect(yams([[3, 3, 3, 3, 5]])).not.toBe("Brelan");
    });
});
