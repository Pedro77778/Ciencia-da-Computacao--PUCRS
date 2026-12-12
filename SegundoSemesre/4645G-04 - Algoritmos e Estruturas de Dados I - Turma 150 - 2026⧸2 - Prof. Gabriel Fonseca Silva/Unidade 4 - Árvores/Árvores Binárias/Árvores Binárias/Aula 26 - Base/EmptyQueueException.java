/**
 * Classe de excecao de fila vazia.
 * @author Isabel H. Manssour, Gabriel Fonseca Silva
 */

public class EmptyQueueException extends RuntimeException {

    public EmptyQueueException(String message) {
        super(message);
    }
    
}
