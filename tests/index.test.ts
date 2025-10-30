import {
    BRELAN_SCORE,
    CARRE_SCORE,
    FULL_SCORE,
    GRANDE_SUITE_SCORE,
    isStrictelySameDice,
    yams,
    YAMS_SCORE
} from "../src/index";


describe("Implémentation Brelan", () => {
    test("doit retourner '28' quand seulement trois dés ont la même valeur (Brelan)", () => {
        expect(yams([[1, 1, 1, 4, 5]])).toBe(BRELAN_SCORE);
        expect(yams([[2, 2, 2, 3, 4]])).toBe(BRELAN_SCORE);
    });

    test ("Doit retourner autre chose que 28 en cas de non Brelan", () => {
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe(BRELAN_SCORE);
        expect(yams([[3, 3, 3, 3, 5]])).not.toBe(BRELAN_SCORE);
    });
});

describe ("Implémentation Carré", () => {
    test("Doit retourner '35' quand quatre dés ont la même valeur (Carré)", () => {
        expect(yams([[1, 1, 1, 1, 5]])).toBe(CARRE_SCORE);
        expect(yams([[2, 2, 2, 3, 2]])).toBe(CARRE_SCORE);
    });

    test ("Doit retourner autre chose que 35 en cas de non Carré", () => {
        expect(yams([[1, 1, 1, 1, 1]])).not.toBe(CARRE_SCORE);
        expect(yams([[3, 3, 1, 3, 1]])).not.toBe(CARRE_SCORE);
    });
});

describe ("Implémentation Full", () => {
    test("Doit retourner '30' quand un full est lancé", () => {
        expect(yams([[2, 2, 3, 3, 3]])).toBe(FULL_SCORE);
        expect(yams([[4, 4, 4, 5, 5]])).toBe(FULL_SCORE);
    });

    test ("Doit retourner autre chose que 30 en cas de non Full", () => {
        expect(yams([[1, 1, 1, 1, 2]])).not.toBe(FULL_SCORE);
        expect(yams([[2, 2, 2, 2, 2]])).not.toBe(FULL_SCORE);
    });
});

describe ("Implémentation Grande Suite", () => {
    test("Doit retourner '40' quand une grande suite est lancée", () => {
        expect(yams([[1, 2, 3, 4, 5]])).toBe(GRANDE_SUITE_SCORE);
        expect(yams([[2, 3, 4, 5, 6]])).toBe(GRANDE_SUITE_SCORE);
    });

    test ("Doit retourner autre chose que 40 en cas de non Grande Suite", () => {
        expect(yams([[1, 3, 4, 5, 6]])).not.toBe(GRANDE_SUITE_SCORE);
        expect(yams([[1, 2, 2, 4, 5]])).not.toBe(GRANDE_SUITE_SCORE);
    });
});

describe ("Implémentation Yams", () => {
    test("Doit retourner '50' quand un Yams est lancé", () => {
        expect(yams([[1, 1, 1, 1, 1]])).toBe(YAMS_SCORE);
        expect(yams([[2, 2, 2, 2, 2]])).toBe(YAMS_SCORE);
    })

    test ("Doit retourner autre chose que 50 en cas de non Yams", () => {
        expect(yams([[3, 3, 3, 3, 4]])).not.toBe(YAMS_SCORE);
        expect(yams([[4, 4, 4, 5, 5]])).not.toBe(YAMS_SCORE);
    });
});

describe ("Implémentation Zéro", () => {
    test("Doit retourner la somme de lancement quand aucune figure n'est atteinte", () => {
        expect(yams([[1, 2, 2, 4, 5]])).toBe(14);
        expect(yams([[2, 3, 4, 4, 6]])).toBe(19);
        expect(yams([[1, 3, 3, 3, 6]])).not.toBe(16);
        expect(yams([[2, 2, 2, 2, 2]])).not.toBe(10);
    });
});

describe ("Implémentation Multi-lancers", () => {
    test("Doit retourner le score total de plusieurs lancers", () => {
        expect(yams([[1, 1, 1, 4, 5], [2, 2, 2, 2, 3], [1, 2, 3, 4, 5]])).toBe(BRELAN_SCORE + CARRE_SCORE + GRANDE_SUITE_SCORE);
    });

    test("Doit retourner le score total de plusieurs lancers sans figure", () => {
        expect(yams([[1, 2, 2, 4, 5], [2, 3, 4, 4, 6], [1, 3, 3, 4, 6]])).toBe(14 + 19 + 17);
    });
});

describe ("isStrictelySameDice vérifie si tous les dés sont identiques", () => {
   test("Doit retourner true si tous les dés ont la même valeur pour le nombre de dés spécifié", () => {
       expect(isStrictelySameDice([1, 1, 1], 3)).toBe(true);
         expect(isStrictelySameDice([2, 2, 2, 2], 4)).toBe(true);
         expect(isStrictelySameDice([3, 3, 3, 3, 3], 5)).toBe(true);
   });

   test ("Doit retourner false si les dés n'ont pas tous la même valeur pour le nombre de dés spécifié", () => {
         expect(isStrictelySameDice([1, 1, 2], 3)).toBe(false);
         expect(isStrictelySameDice([2, 2, 2, 3], 4)).toBe(false);
         expect(isStrictelySameDice([3, 3, 3, 4, 3], 5)).toBe(false);
   });
});

describe ("Implémentation bonus test", () => {
    test("Doit retourner le score total de plusieurs lancers avec figures déjà prises", () => {
        expect(yams([[1,1,1,2,2], [1,1,1,2,2], [1,1,1,2,2]])).toBe(FULL_SCORE + BRELAN_SCORE + 7);
    });
});