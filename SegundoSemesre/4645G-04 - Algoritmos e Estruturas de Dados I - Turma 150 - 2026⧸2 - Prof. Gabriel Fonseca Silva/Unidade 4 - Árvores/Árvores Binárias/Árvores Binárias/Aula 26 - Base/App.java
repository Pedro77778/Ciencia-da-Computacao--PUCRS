/**
 * Classe App.
 * @author Isabel H. Manssour, Gabriel Fonseca Silva
 */

public class App {

    public static void main(String[] args) {
        BinaryTreeOfInteger b = new BinaryTreeOfInteger();
        b.addRoot(1);
        b.addLeft(2, 1);
        b.addRight(3, 1);
        b.addRight(0, 3);
        b.addLeft(4, 2);
        b.addRight(5, 2);
        b.addRight(6, 5);
        b.addRight(7, 6);
        
        System.out.println("Total de nodos da arvore: " + b.size());

        System.out.println("Caminhamento pre:");
        System.out.println(b.preOrderTraversal());

        System.out.println("Caminhamento em ordem:");
        System.out.println(b.inOrderTraversal());

        System.out.println("Caminhamento pos:");
        System.out.println(b.postOrderTraversal());

        System.out.println("Caminhamento em largura:");
        System.out.println(b.breadthFirstTraversal());
        
        b.removeBranch(5);
        System.out.println("Total de nodos da arvore: " + b.size());
        
        System.out.println("---------------------");
        b.generateDOT();
    }
}
