public class AppLivroBasico
{
    public static void main(String[] args)
    {
        LivroBasico livro = new LivroBasico("Introdução à Programação", "Autora X");

        System.out.println(livro);

        livro.setPaginas(180);

        boolean emprestimo = livro.emprestar("Marina");
        System.out.println("Empréstimo realizado? " + emprestimo);

        System.out.println(livro);

        boolean devolucao = livro.devolver();
        System.out.println("Devolução realizada? " + devolucao);

        System.out.println(livro);
    }
}