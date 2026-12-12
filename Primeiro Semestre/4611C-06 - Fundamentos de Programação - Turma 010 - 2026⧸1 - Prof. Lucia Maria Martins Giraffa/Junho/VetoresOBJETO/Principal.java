// Fundamentos 2025

// Fundamentos 2026
//Estudo de vetor de Objetos 
// auxiliando a implementar o TF
//aqui criamos os objetos e usamos os metodos de cada classe
//o que se relaciona oa objeto Bicho esta na classe Bicho
//o que se relaciona ao vetor de objetos esta na classe CadastroBicho

public class Principal
{
    public static void main(String [] args)
    {
         CadastroBichos cg= new CadastroBichos(3); //crio o vetor de objeto ..aqui usei 3 como length--tamanho do vetor
         //crie 3 objetos do tipo Bicho
         Bicho g1= new Bicho ("Fufu",2,"branca");
         Bicho g2= new Bicho ("Felix",3,"preto e branco");
         Bicho g3= new Bicho ("Ulisses",1,"amarelo");
         //observem que aqui eu adiciono no vetor
         //lembrar que adiciono os enderecos
         cg.adicionaNoVetor(g1);
         cg.adicionaNoVetor(g2);
         cg.adicionaNoVetor(g3);
         cg.imprimeVetor();
         
         //duas opces de calcular a media para exemplificar
         double media=(g1.getIdade()+g2.getIdade()+g3.getIdade())/3;
         System.out.println("\n Media de idade dos gatos direto dos objetos: " + media);
         
         //***direto do vetor de objeto
         System.out.println("\n Media de idade dos gatos usando metodo da classe cadastro: " + cg.media());
         
         int quant1=0;
         if (g1.getCor().equalsIgnoreCase("Branca")) {quant1++;}
         if (g2.getCor().equalsIgnoreCase("Branca")) {quant1++;}
         if (g3.getCor().equalsIgnoreCase("Branca")) {quant1++;}
         
         System.out.println("\n Quantidade de gatos brancos direto dos objetos: "+ quant1);
                
         // como  o metodo pede o endereço do vetor para poder usar terei de combinar para acessar o vetor na memoria
         System.out.println ("\n Mostrando o endereco do vetor (em funcao de como criei o metodo) : " +cg.getBicho());
         //*** agora usando o metdo e pegando direto do vetor de objeto
         int quant=cg.contaBichosBrancos(cg.getBicho());
         System.out.println("\n Quantidade de gatos brancos pegos usando metodo da classe cadastro: " +quant);
         
         cg.removeBicho(g2);
         cg.imprimeVetor();
        

    }
    
}
