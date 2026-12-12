
/** Classe que representa uma árvore binária de inteiros
 * @author Isabel H. Manssour, Gabriel Fonseca Silva
 */
public class BinaryTreeOfInteger 
{

    // Classe interna Node
    private class Node 
    {

        public Node father;
        public Node left;
        public Node right;
        private Integer element;

        public Node(Integer element) {
            father = null;
            left = null;
            right = null;
            this.element = element;
        }
    }

    // Atributos
    private Node root; //referência para o nodo raiz
    private int count; //contagem do número de nodos

    // Metodos da classe BinaryTreeOfInteger ------------------------

    /**
     * Metodo construtor.
     */
    public BinaryTreeOfInteger() {
        count = 0;
        root = null;
    }

    /**
     * Remove todos os elementos da arvore.
     */
    public void clear() {
        count = 0;
        root = null;
    }

    /**
     * Verifica se a arvore esta vazia ou nao.
     *
     * @return true se arvore vazia e false caso contrario.
     */
    public boolean isEmpty() {
        return (root == null);
    }

    /**
     * Retorna o total de elementos da arvore.
     *
     * @return total de elementos
     */
    public int size() {
        return count;
    }

    /**
     * Retorna o elemento armazenado na raiz da arvore.
     *
     * @throws EmptyTreeException se arvore vazia.
     * @return elemento da raiz.
     */
    public Integer getRoot() {
        if (isEmpty()) {
            throw new EmptyTreeException();
        }
        return root.element;
    }

    /**
     * Procura a referencia do nodo que contem element.
     * Usa um caminhamento pre-fixado (depth-first) para fazer a busca.
     * @param element elemento a ser procurado.
     * @param target nodo a partir do qual a busca deve ser feita.
     * @return referencia do nodo que contem elem ou NULL se nao encontrado.
     */
    private Node searchNodeRef(Integer element, Node target) {
        // Caso target seja por qualquer motivo
        if ( target == null) return null;

        // Visita o nodo atual (nodo raiz da subarvore)
        if (element.equals(target.element))
            return target; // se achou element na "raiz"
        
        // Visita subarvore da esquerda
        Node aux = searchNodeRef(element, target.left);
        
        // Se nao encontrou, visita a subarvore da direita
        if (aux == null)
            aux = searchNodeRef(element, target.right);
        
        return aux;
    }

    /**
     * Retorna quem e o elemento pai do elemento passado por parametro.
     *
     * @param element
     * @return pai de element
     */
    public Integer getParent(Integer element) {
        Node n = this.searchNodeRef(element, root);
        if (n == null) {
            return null;
        } else if (n.father==null) {
            return null;
        }else {
            return n.father.element;
        }
    }

    /**
     * Altera o elemento da raiz da arvore.
     *
     * @param element a ser colocado na raiz da arvore.
     */
    public void setRoot(Integer element) {
         // Implementar
    }

    /**
     * Insere o elemento como raiz da arvore, se a arvore estiver vazia.
     * @param element a ser inserido.
     * @return true se for feita a insercao, e false caso a arvore nao estiver
     * vazia e a insercao não for feita.
     */
    public boolean addRoot(Integer element) {
        if (root != null) // se a arvore nao estiver vazia
            return false;
        root = new Node(element);
        count++;
        return true;
    }

    /**
     * Insere element a esquerda de elemFather. Se nao encontrar father,
     * ou se father ja tiver um filho a esquerda, element nao e´ 
     * inserido.
     *
     * @param element a ser inserido
     * @param elemFather pai do elemento a ser inserido
     * @return true se foi feita a inserção, e false caso contrario.
     */
    public boolean addLeft(Integer element, Integer elemFather) {
        // Primeiro procura por elemFather
        Node aux = searchNodeRef(elemFather,root);
        
        // Se nao encontrou elemFather
        if (aux == null)
            return false;
        // Se elemFather ja tem filho a esquerda
        if (aux.left != null)
            return false;
        
       // Senao, insere element
       Node n = new Node(element); // primeiro cria o nodo
       n.father = aux; // faz o novo nodo apontar para o pai
       aux.left = n;// faz o pai apontar para o filho
       count++; // atualiza count
       return true;
    }

    /**
     * Insere element a direita de elemFather. Se nao encontrar father,
     * ou se father ja tiver um filho a direita, element nao e´ 
     * inserido.
     *
     * @param element a ser inserido
     * @param elemFather pai do elemento a ser inserido
     * @return true se foi feita a inserção, e false caso contrario.
     */
    public boolean addRight(Integer element, Integer elemFather) {
        // Primeiro procura por elemFather
        Node aux = searchNodeRef(elemFather,root);
        
        // Se nao encontrou elemFather
        if (aux == null)
            return false;
        // Se elemFather ja tem filho a direita
        if (aux.right != null)
            return false;
        
       // Senao, insere element
       Node n = new Node(element); // primeiro cria o nodo
       n.father = aux; // faz o novo nodo apontar para o pai
       aux.right = n;// faz o pai apontar para o filho
       count++; // atualiza count
       return true;
    }

    /**
     * Verifica se element esta ou nao armazenado na arvore.
     *
     * @param element
     * @return true se element estiver na arvore, false caso contrario.
     */
    public boolean contains(Integer element) {
        Node nAux = searchNodeRef(element, root);
        return (nAux != null);
    }

    

    /**
     * Remove um galho da arvore a partir do elemento recebido por parametro.
     *
     * @param element raiz da subarvore a ser removida.
     * @return true se for feita a remocao.
     */
    public boolean removeBranch(Integer element) {
        // Se arvore vazia   
        if (root == null) return false;
        
        // Se remocao a partir da raiz. arvore fica vazia
        if (element.equals(root.element)) {
            clear();
            return true;
        }
        
        // Procura por element
        Node aux = searchNodeRef(element, root);
        
        // Se nao achou element
        if (aux == null) return false;
        
        // Se achou element, faz a remocao
        Node father = aux.father;
        if (aux == father.left) // se for filho a esq
            father.left = null;
        else // se for filho a dir
            father.right = null;
        count = count - countNodes(aux);
        aux.father = null; // opcional
        return true;
    }

    // Conta o numero de nodos a partir de "n"
    private int countNodes(Node n) {
        // Implementar
        return -1;
    }

    /**
     * Troca um elemento da arvore pelo elemento passado por parametro.
     *
     * @param old elemento a ser encontrado para ser substituido.
     * @param element elemento a ser colocado no lugar de old.
     * @return true se fez a troca, false caso contrario.
     */
    public boolean set(Integer old, Integer element) {
        // Implementar
        return false;
    }

    /**
     * Retorna true se element esta armazenado em um nodo externo.
     *
     * @param element
     * @return true se element esta em um nodo externo.
     */
    public boolean isExternal(Integer element) 
    {
        // Implementar
        return false;
    }

    /**
     * Retorna true se element esta armazenado em um nodo interno.
     *
     * @param element
     * @return true se element esta em um nodo interno.
     */
    public boolean isInternal(Integer element) {
        // Implementar
        return false;
    }

    /**
     * Retorna true se element tem um filho a esquerda.
     *
     * @param element
     * @return true se element tem um filho a esquerda, false caso contrario.
     */
    public boolean hasLeft(Integer element) {
        // Implementar
        return false;
    }

    /**
     * Retorna true se element tem um filho a direita.
     *
     * @param element
     * @return true se element tem um filho a direita, false caso contrario.
     */
    public boolean hasRight(Integer element) {
        // Implementar
        return false;
    }

    /**
     * Retorna o filho a esquerda de element.
     *
     * @param element
     * @return o filho a esquerda, ou null se nao tiver filho a esquerda.
     */
    public Integer getLeft(Integer element) {
        // Implementar
        return null;
    }

    /**
     * Retorna o filho a direita de element.
     *
     * @param element
     * @return o filho a direita, ou null se nao tiver filho a direita.
     */
    public Integer getRight(Integer element) {
        // Implementar
        return null;
    }

    /**
     * Retorna uma lista com todos os elementos da arvore na ordem do
     * caminhamento pre-fixado.
     *
     * @return lista com todos os elementos da arvore.
     */
    public LinkedListOfInteger preOrderTraversal() {
        LinkedListOfInteger lista = new LinkedListOfInteger();
        preOrderTraversalAux(root, lista);
        return lista;
    }

    private void preOrderTraversalAux(Node n, LinkedListOfInteger lista) {
        if (n != null) {
            lista.add(n.element); // visita raiz
            preOrderTraversalAux(n.left, lista); // percorre subarvore da esq
            preOrderTraversalAux(n.right, lista); // percorre subarvore da dir
        }
    }

    /**
     * Retorna uma lista com todos os elementos da arvore na ordem do
     * caminhamento pos-fixado.
     *
     * @return lista com todos os elementos da arvore.
     */
    public LinkedListOfInteger postOrderTraversal() {
        LinkedListOfInteger lista = new LinkedListOfInteger();
        postOrderTraversalAux(root, lista);
        return lista;
    }
    private void postOrderTraversalAux(Node n, LinkedListOfInteger lista) {
        // Implementar
    }

    /**
     * Retorna uma lista com todos os elementos da arvore na ordem do
     * caminhamento central.
     *
     * @return lista com todos os elementos da arvore.
     */
    public LinkedListOfInteger inOrderTraversal() {
        LinkedListOfInteger lista = new LinkedListOfInteger();
        inOrderTraversalAux(root, lista);
        return lista;
    }

    private void inOrderTraversalAux(Node n, LinkedListOfInteger lista) {
        // Implementar
    }

    /**
     * Retorna uma lista com todos os elementos da arvore na ordem do
     * caminhamento em largura (por niveis).
     *
     * @return lista com todos os elementos da arvore.
     */
    public LinkedListOfInteger breadthFirstTraversal() {
        LinkedListOfInteger lista = new LinkedListOfInteger();
        if (root != null) {
            Queue<Node> fila = new Queue<>();
            // Coloca a raiz na fila
            fila.enqueue(root);
            
            // Enquanto a fila nao estiver vazia
            while (!fila.isEmpty()) {
                // Tira o nodo da fila
                Node n = fila.dequeue();
                // Coloca o elemento do nodo na lista
                lista.add(n.element);
                // Coloca os filhos do nodo na fila
                if (n.left != null)
                    fila.enqueue(n.left);
                if (n.right != null)
                    fila.enqueue(n.right);                
            }
        }
        return lista;
    }


    public int height() {
        // Implementar
        return -1;
    }

    public int level(Integer element) {
        // Implementar
        return -1;
    }

    /**
     * Conta o numero de folhas da arvore.
     * @return numero de folhas da arvore.
     */
    public int countLeaves() {
        return countLeaves(root);
    }

    private int countLeaves(Node n) {
        // Implementar
        return -1;
    }



    /**
     * Metodos para gerar a saida no formato DOT
     * Esta saida pode ser visualizada no GraphViz
     * Versoes online do GraphViz pode ser encontradas em:
     * http://www.webgraphviz.com/
     * http://viz-js.com/
     * https://dreampuf.github.io/GraphvizOnline
     */

    // Método principal para gerar a saída no formato DOT
    public void generateDOT() {
        System.out.println("digraph g { \nnode [shape = record,height=.1];\n" + "\n");

        generateNodesDOT();
        System.out.println("");
        generateConnectionsDOT(root);
        System.out.println("}" + "\n");
    }

   

    // Gera a parte do arquivo DOT que define os nodos
    // Método recursivo
    public void generateNodesDOT() {
        generateNodesDOT(root);
    }

    private void generateNodesDOT(Node node) {
        if (node == null) {
            return;
        }
        generateNodesDOT(node.left);
        //node10[label = "<esq> | 10 | <dir> "];
        System.out.println("node" + node.element + "[label = \"<esq> | " + node.element + " | <dir> \"]" + "\n");
        generateNodesDOT(node.right);
    }


    // Gera a parte do arquivo DOT que define as conexoes (arestas)
    // Método recursivo
    public void generateConnectionsDOT() {
        generateConnectionsDOT(root);
    }


    private void generateConnectionsDOT(Node node) {
        if (node == null) {
            return;
        }

        generateConnectionsDOT(node.left);
        //   "nodeA":esq -> "nodeB" [color="0.650 0.700 0.700"]
        if (node.left != null) {
            System.out.println("\"node" + node.element + "\":esq -> \"node" + node.left.element + "\" " + "\n");
        }

        generateConnectionsDOT(node.right);
        //   "nodeA":dir -> "nodeB";
        if (node.right != null) {
            System.out.println("\"node" + node.element + "\":dir -> \"node" + node.right.element + "\" " + "\n");
        }
        //"[label = " << nodo->hDir << "]" <<endl;
    }

    
}
