public class AppPessoaBasica
{
    public static void main(String[] args)
    {
        PessoaBasica pessoa = new PessoaBasica("João");

        System.out.println(pessoa);

        pessoa.setIdade(20);
        pessoa.setAltura(1.75);
        pessoa.setEmail("joao@email.com");

        System.out.println(pessoa);
    }
}