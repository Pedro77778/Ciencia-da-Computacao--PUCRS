public class AppAlunoBasico
{
    public static void main(String[] args)
    {
        AlunoBasico aluno = new AlunoBasico("Carla");

        System.out.println(aluno);

        aluno.setIdade(18);
        aluno.setNota1(8.0);
        aluno.setNota2(6.5);
        aluno.verificarAprovacao();

        System.out.println(aluno);
    }
}