//Em um jogo, o jogador recebe pontos a cada fase. Na fase i, ele ganha
//(2i+5) pontos. Calcule o total de pontos acumulados ao final de 20 fases.


public class JogoePontos
{
public static void main(String[] args) 
    {
       int soma = 0;
       for (int i = 1; i<=20;i++)
            {
                soma = soma + (2*i+5);
                System.err.println(soma);
            }

    }

}