//classe Bicho basica
// Fundamentos 2026
public class Bicho
{
    private String nome;
    private int idade;
    private String cor;
    
    public Bicho(String nome, int idade, String cor)//aqui usei memso nome para as variaveis
    {
        this.nome = nome;
        this.idade = idade;
        this.cor = cor;
    }
    
    public String getNome(){ return nome;}
    public int getIdade(){ return idade; }
    public String getCor(){ return cor; }
    
    public void setNome(){ String nome;}
    public void setIdade(){ int idade; }
    public void setCor(){ String cor; }
        
    public String toString(){
        return " Nome: " + nome + "\n Idade: " + idade + "\n Cor: " + cor;
    }
    
    
}
