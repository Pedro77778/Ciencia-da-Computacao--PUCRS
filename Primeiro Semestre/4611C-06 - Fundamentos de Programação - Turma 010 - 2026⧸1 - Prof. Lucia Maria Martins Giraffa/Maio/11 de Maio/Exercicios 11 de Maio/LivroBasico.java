public class LivroBasico
{
    private String titulo;
    private String autor;
    private int paginas;
    private boolean emprestado;
    private String leitor;

    public LivroBasico(String titulo, String autor)
    {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = 0;
        this.emprestado = false;
        this.leitor = null;
    }

    public String getTitulo()
    {
        return titulo;
    }

    public String getAutor()
    {
        return autor;
    }

    public int getPaginas()
    {
        return paginas;
    }

    public boolean getEmprestado()
    {
        return emprestado;
    }

    public String getLeitor()
    {
        return leitor;
    }

    public void setPaginas(int paginas)
    {
        if (paginas > 0)
        {
            this.paginas = paginas;
        }
    }

    public boolean emprestar(String leitor)
    {
        if (emprestado == false && leitor != null)
        {
            this.emprestado = true;
            this.leitor = leitor;
            return true;
        }

        return false;
    }

    public boolean devolver()
    {
        if (emprestado == true)
        {
            this.emprestado = false;
            this.leitor = null;
            return true;
        }

        return false;
    }

    public String toString()
    {
        return "\nTítulo: " + titulo +
               "\nAutor: " + autor +
               "\nPáginas: " + paginas +
               "\nEmprestado: " + emprestado +
               "\nLeitor: " + leitor;
    }
}