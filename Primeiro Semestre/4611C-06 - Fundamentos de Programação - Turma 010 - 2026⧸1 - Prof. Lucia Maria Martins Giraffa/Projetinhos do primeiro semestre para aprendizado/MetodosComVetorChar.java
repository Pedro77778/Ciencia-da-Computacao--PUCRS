public class MetodosComVetorChar
{
	    public static void main (String[] args)
			{

				String texto = "Casa";
				char[] vetorChar = texto.toCharArray();

				imprimir(vetorChar);
				
				tamanho(vetorChar);

				int posicao = 3;
				caractereNaPosicao(vetorChar, posicao);
			}

// Em TODOS métodos que recebem vetor como parâmetro, a primeira
// instrução deve ser qa criação de uma variável inteira
// chamada tam. Ex: int tam = vetor.length;

public static void  imprimir(char[] vetorChar)
{
	int tam = vetorChar.length;
	for (int i = 0; i < tam; i++)
	{
		System.out.print(vetorChar[i]);
	}
}


public static void tamanho(char[] vetorChar)
	{
		int tam = vetorChar.length;
		System.out.println("Tamanho do vetor: " + tam);
	}

public static void caractereNaPosicao(char[] vetorChar, int posicao)
	{
		int tam = vetorChar.length;
		if (posicao >= 0  && posicao < tam)
		{
			System.out.println("Caractere na posição " + posicao + ": " + vetorChar[posicao]);
		}
		else
		{
			System.out.println("Posição inválida");
		}
	}

public static void estaVazio (char[] vetorChar)
	{
	int tam = vetorChar.length;
	boolean isVazio = (vetorChar == null);

	if (isVazio) 
		{
    	System.out.println("O vetor está vazio ou não foi inicializado!");
		}
	else 
		{
		System.out.println("O vetor não está vazio!");
		}
	}
}