public class AlunoBasico
{
    private String nome;
    private int idade;
    private double nota1;
    private double nota2;
    private boolean aprovado;

    public AlunoBasico(String nome)
    {
        this.nome = nome;
        this.idade = 0;
        this.nota1 = 0.0;
        this.nota2 = 0.0;
        this.aprovado = false;
    }

    public String getNome()
    {
        return nome;
    }

    public int getIdade()
    {
        return idade;
    }

    public double getNota1()
    {
        return nota1;
    }

    public double getNota2()
    {
        return nota2;
    }

    public boolean getAprovado()
    {
        return aprovado;
    }

    public void setIdade(int idade)
    {
        this.idade = idade;
    }

    public void setNota1(double nota1)
    {
        this.nota1 = nota1;
    }

    public void setNota2(double nota2)
    {
        this.nota2 = nota2;
    }

    public double calcularMedia()
    {
        return (nota1 + nota2) / 2.0;
    }

    public void verificarAprovacao()
    {
        if (calcularMedia() >= 7.0)
        {
            aprovado = true;
        }
        else
        {
            aprovado = false;
        }
    }

    public String toString()
    {
        return "\nNome: " + nome +
               "\nIdade: " + idade +
               "\nNota 1: " + nota1 +
               "\nNota 2: " + nota2 +
               "\nMédia: " + calcularMedia() +
               "\nAprovado: " + aprovado;
    }
}