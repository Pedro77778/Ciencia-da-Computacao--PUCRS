// Uma aplicação faz requisições a uma API. No dia i, ela faz 3i requisições.
//Calcule o total de requisições feitas em 30 dias.

public class RequisicoesAPI 
{
    public static void main(String[] args) 
    {
       int soma = 0;
       for (int i = 1; i<=30;i++)
            {
                soma = soma + (3*i);
                System.err.println(soma);
            }

    }

}
