public class MediaFormatada
{
    public static void main(String args[])
    {
        // Declaracao de tres valores do tipo double (numeros reais)
        // Em Java sempre usamos PONTO para escrever numeros decimais no codigo
        double valor1 = 10.0;
        double valor2 = 8.5;
        double valor3 = 9.2;

        // Calculo da media aritmetica
        double media = (valor1 + valor2 + valor3) / 3;

        // Impressao formatada usando printf
        // %.3f significa imprimir um numero real com 3 casas decimais
        System.out.printf("Media dos valores: %.3f", media);

        /*
        POR QUE APARECE VIRGULA NA IMPRESSAO?

        O printf segue as configuracoes regionais (Locale) do sistema
        operacional ou da maquina virtual Java.

        No Brasil e em varios paises da Europa o separador decimal
        padrao e a VIRGULA.

        Exemplo no Brasil:
        9,233

        Em paises como Estados Unidos o separador decimal e o PONTO.

        Exemplo:
        9.233

        Portanto o programa calcula corretamente usando ponto,
        mas na hora de imprimir o Java usa o formato regional
        configurado no computador.
        Portanto, o Java não “descobre” que é Brasil sozinho.
Ele usa a configuração regional do sistema operacional.

Observação interessante para alunos:

mesmo que o resultado apareça com vírgula, no código Java sempre usamos ponto para escrever números.

        Isso nao altera o valor numerico, apenas a forma de exibicao.
        */
    }
}