//Fundamento/ 2026

//organizando a colecao de bichos "lista" que não e lista! e um vetor de objetos tipo Bicho
//operacoes basicas que irao usar no TF

public class CadastroBichos
{
    private Bicho [] vetor;//variavel de objeto para armazenar o endereco quando criar o vetor
    private int index;

    public CadastroBichos(int tamanho)//o construtor receb por parametro o atributo tamanho e cria o vetor ..ou seja a estrutura que recebera os objetos
    {
        vetor = new Bicho[tamanho];
        index = 0;//varavel auxiliar para acompanhar as posicoes utilizadas do vetor
    }

    public boolean adicionaNoVetor(Bicho c) //metodo para adicionar objeto em cada posicao
    {
        if(index >= vetor.length)//se vetor estiver todo preenchido ....retorna false
            {
                return false;
            } 
            else {
                    vetor[index] = c;
                    index++;//atualizo index para ficar pornta a proxima posicao disponivel 
                    return true;
                }//se tiver espaço coloca elemennto na posicao e retorna true
    }
    
     public int localizaBicho(Bicho g) 
     {  int local=-1;
         for(int i=0; i<index; i++)
         {
            if(vetor[i]==g){local=i;}            
                      
        }
        return local;
    }
    
    public boolean removeBicho(Bicho g)
    {//acha objeto e "apaga" o conteudo deslocando os elementos do final ate as posicoes livres
        int posicao= localizaBicho(g);
               {
                for(int i= posicao; i<index-1; i++){
                    vetor[i] = vetor[i+1];
                }
                vetor[index-1] = null;      
                index--;        
                return true; 
            }
    }
            
        public void imprimeVetor()
        {
        for(int i=0; i<index; i++){
            System.out.println("\nCadastro de gatos na posicao" + (i+1)+ "\n********* ** ***** ** *******");            
            System.out.println(vetor[i].toString() + " ");//usa o toString da classe base Bicho
        }        
    }

    public int contaBichosBrancos(Bicho [] g)
    { //para usar vou precisar do endereco do objeto da posicao
        int conta = 0; //contador de bichos na cor branca      
        for(int i=0; i<g.length; i++)//reposicono a pesquisa na 1a posicao
        {
            if(g[i].getCor().equalsIgnoreCase("Branca")){                
                conta++;
            }
        }
        return conta;
    }
    
    public int contaBichosCor(Bicho [] g, String cor)
    {
        int conta = 0;    //contador  de bichos na cor escolhida    
        for(int i=0; i<g.length; i++){
            if(g[i].getCor().equalsIgnoreCase(cor)){                
                conta++;
            }
        }
        return conta;
    }
    
    public Bicho[] getBicho() {return vetor; }//retorna endereco onde esta o vetor para facilitar acesso ao seu conteudo
    // lembrar que tenho uma variavel que guarda o endereco onde foi criado o vetor de objetos
    //a partir dela eh que poderei acessar os conteudos que tambem sao enderecos de objetos 
    //e una "caminhada" por enderecos =]
    
    public double media() 
    {
        double soma=0;
        int tam=vetor.length;
     for (int i=0;i<tam;i++)
         {
         soma=vetor[i].getIdade()+ soma;
        }
        return soma/tam;
    }
     //aqui e um exemplo
    }