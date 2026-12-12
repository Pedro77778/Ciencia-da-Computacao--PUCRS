//Fundamentos Profa.Giraffa
// Objetivo: declarar e preencher duas matrizes (3x5 e 3x3),
// sendo a segunda preenchida com formula i*2 + j,
// e exibir os elementos em formato bidimensional

public class MatrizesBasico {
    // Metodo principal do programa
    public static void main(String[] args) {

        // Declara matriz de inteiros com 3 linhas e 5 colunas
        int[][] matrizA = new int[3][5];

        // Declara outra matriz de inteiros com 3 linhas e 3 colunas
        int[][] matrizB = new int[3][3];

        // ---------- Atribuicao de valores para a matrizA ----------
        matrizA[0][0] = 1;
        matrizA[0][1] = 2;
        matrizA[0][2] = 3;
        matrizA[0][3] = 4;
        matrizA[0][4] = 5;

        matrizA[1][0] = 6;
        matrizA[1][1] = 7;
        matrizA[1][2] = 8;
        matrizA[1][3] = 9;
        matrizA[1][4] = 10;

        matrizA[2][0] = 11;
        matrizA[2][1] = 12;
        matrizA[2][2] = 13;
        matrizA[2][3] = 14;
        matrizA[2][4] = 15;

        // ---------- Atribuicao de valores para a matrizB com formula ----------
        // Usa dois lacos for para percorrer linhas e colunas
        for (int i = 0; i < 3; i++) {           // percorre as linhas
            for (int j = 0; j < 3; j++) {       // percorre as colunas
                matrizB[i][j] = i * 2 + j;      // formula para gerar valores
            }
        }
b
        // ---------- Impressao das matrizes usando metodo ----------
        System.out.println("Matriz A (3x5):");
        imprimirMatriz(matrizA);

        System.out.println("\nMatriz B (3x3):");
        imprimirMatriz(matrizB);
    }

    // Metodo para imprimir uma matriz de inteiros em formato bidimensional
    public static void imprimirMatriz(int[][] matriz) {
        // Loop externo percorre as linhas
        for (int i = 0; i < matriz.length; i++) {
            // Loop interno percorre as colunas de cada linha
            for (int j = 0; j < matriz[i].length; j++) {
                System.out.print(matriz[i][j] + "\t"); // imprime valor com tabulacao
            }
            System.out.println(); // quebra de linha apos cada linha da matriz
        }
    }
}

/*
EXPLICACAO SOBRE MATRIZES EM JAVA

Uma matriz e uma estrutura bidimensional formada por linhas e colunas.
Cada elemento e acessado por dois indices: matriz[i][j],
onde i representa a linha e j representa a coluna (ambos iniciam em 0).

No exemplo acima:
- A matrizA foi preenchida manualmente com valores fixos.
- A matrizB foi preenchida com dois lacos for aninhados (um dentro do outro).
  O laco externo percorre as linhas e o interno percorre as colunas.
  Em cada posicao, o valor e calculado com a formula i*2 + j.

Isso significa que:
linha 0 -> valores 0, 1, 2
linha 1 -> valores 2, 3, 4
linha 2 -> valores 4, 5, 6

O metodo imprimirMatriz recebe uma matriz como parametro
e exibe seus valores de forma organizada, com tabulacao,
formando uma representacao visual bidimensional.
*/
