public class Main
{
    // Algoritmo de Pesquisa Sequencial
    // Retorna o indice no arranjo "v" que possui o valor de "value"
    // Retorna -1 caso o valor não seja encontrado
    public static int sequentialSearch(int[] v, int value) {
        return -1;       
    }

    // Algoritmo de Pesquisa Binária
    // Retorna o indice no arranjo "v" que possui o valor de "value"
    // Retorna -1 caso o valor não seja encontrado
    public static int binarySearch(int[] v, int value) {
        return -1;  
    }

    // Algoritmo de Ordenação BubbleSort
    // Ordena o arranjo "v"
    public static void bubbleSort(int v[]) {
        return;
    }

    // Algoritmo de Ordenação InsertionSort
    // Ordena o arranjo "v"
    public static void insertionSort(int v[]) {
        return;
    }

    public static void printArray(int v[]) {
        for (int i = 0; i < v.length; i++)
            System.out.print(v[i] + ", ");
        System.out.println();
        return;
    }

    public static void main(String[] args) {
        int n = 50;
        int[] vet = new int[n];

        // Parte 1 - Busca Sequencial em um arranjo ordenado
        for(int i=0; i<n; i++) // Criamos um arranjo em ordenado (crescente)
            vet[i] = i;

        System.out.println("Part 1 - Sorted Sequential Search");
        System.out.println("Sorted Array");
        printArray(vet);
        System.out.println("Index of (n-1): " + sequentialSearch(vet, n - 1));
        System.out.println("Index of (-1): " + sequentialSearch(vet, -1));
        System.out.println("----------------");
        //---------------------------


        // Parte 2 - Busca Sequencial em um arranjo desordenado
        for(int i=0; i<n; i++) // Criamos um arranjo decrescente
            vet[i] = n - i - 1;

        System.out.println("Part 2 - Unsorted Sequential Search");
        System.out.println("Unsorted Array");
        printArray(vet);
        System.out.println("Index of (n-1): " + sequentialSearch(vet, n - 1));
        System.out.println("Index of (-1): " + sequentialSearch(vet, -1));
        System.out.println("----------------");
        //---------------------------


        // Parte 2.5 - Busca Binária em um arranjo ordenado
        for(int i=0; i<n; i++) // Criamos um arranjo em ordenado (crescente)
            vet[i] = i;

        System.out.println("Part 2.5 - Sorted Binary Search");
        System.out.println("Sorted Array");
        printArray(vet);
        System.out.println("Index of (n-1): " + binarySearch(vet, n - 1));
        System.out.println("Index of (-1): " + binarySearch(vet, -1));
        System.out.println("----------------");
        //---------------------------


        // Parte 3 - Ordenação com BubbleSort e Busca Binária
        for(int i=0; i<n; i++) // Criamos um arranjo em ordem decrescente
            vet[i] = n - i - 1;

        System.out.println("Part 3 - Sorted Binary Search - BubbleSort");
        bubbleSort(vet);
        System.out.println("Sorted Array - BubbleSort");
        printArray(vet);
        System.out.println("Index of (n-1): " + binarySearch(vet, n - 1));
        System.out.println("Index of (-1): " + binarySearch(vet, -1));
        System.out.println("----------------");
        //---------------------------

        // Parte 4 - Ordenação com InsertionSort e Busca Binária   
        for(int i=0; i<n; i++) // Criamos um arranjo em ordem decrescente
            vet[i] = n - i - 1;


        System.out.println("Part 4 - Sorted Binary Search - InsertionSort");
        insertionSort(vet);
        System.out.println("Sorted Array - InsertionSort");
        printArray(vet);
        System.out.println("Index of (n-1): " + binarySearch(vet, n - 1));
        System.out.println("Index of (-1): " + binarySearch(vet, -1));
    }
}