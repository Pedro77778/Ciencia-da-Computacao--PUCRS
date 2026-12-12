(() => {
  const operation = document.body.dataset.operation;

  if (!document.getElementById('nodes')) {
    document.body.insertAdjacentHTML('afterbegin', `
      <header class="site-header"><a class="brand" href="index.html">← <span id="brandOperation"></span></a></header>
      <main class="lab-shell">
        <div class="lab-heading"><div><p class="eyebrow" id="eyebrow"></p><h1 id="title"></h1></div><p id="intro"></p></div>
        <div class="lab-grid">
          <section class="canvas-card">
            <div class="toolbar">
              <div class="toolbar-field" id="valueField"><label id="valueLabel" for="valueInput">Elemento</label><input id="valueInput" type="number"></div>
              <div class="toolbar-field" id="indexField"><label id="indexLabel" for="indexInput">Índice</label><input id="indexInput" type="number"></div>
              <div class="checkbox-field" id="emptyField"><input id="emptyInput" type="checkbox"><label for="emptyInput">Lista vazia</label></div>
              <button class="secondary-button" id="prepare" type="button">Reiniciar operação</button>
            </div>
            <div class="array-wrap linked-wrap"><div class="linked-list" id="nodes" role="img"></div><div class="sublist-view" id="sublistView" hidden></div></div>
            <div class="variable-panel"><h2>Variáveis</h2><div class="variable-grid" id="variables"></div></div>
            <div class="status-bar"><div class="metrics"><span>nodos visitados <strong id="visits"></strong></span><span>referências alteradas <strong id="moves"></strong></span></div><div class="legend"><span><i class="dot read"></i>leitura</span><span><i class="dot write"></i>escrita</span><span><i class="dot found"></i>resultado</span></div></div>
          </section>
          <aside class="control-card" aria-live="polite"><h2>Execução</h2><div class="control-group step-copy-group"><p class="step-title" id="stepTitle"></p><p class="step-message" id="stepMessage"></p></div><div class="control-group"><pre class="formula"><code id="code"></code></pre></div><div class="control-group complexity-group"><div class="metric"><span>Complexidade</span><strong id="complexity"></strong></div><p class="complexity-note" id="complexityNote"></p></div><div class="control-group"><div class="step-actions"><button class="secondary-button" id="previous" type="button">Anterior</button><button class="primary-button" id="next" type="button">Próximo passo</button></div><p class="progress-label" id="progress"></p></div></aside>
        </div>
      </main>`);
  }

  const $ = id => document.getElementById(id);
  const baseValues = [4, 9, 15, 22, 31];
  const duplicateValues = [4, 9, 4, 15, 4];
  const clone = values => values.slice();
  const codeCatalog = {
    append: {
      java: [
        'public void add(Integer element) {',
        '    Node n = new Node(element);',
        '    if (head == null) {',
        '        head = n;',
        '    } else {',
        '        tail.next = n;',
        '    }',
        '    tail = n;',
        '    count++;',
        '}'
      ],
      pseudo: [
        'FUNCTION add(element)',
        '    CREATE n WITH element',
        '    IF head EQUALS null',
        '        SET head TO n',
        '    ELSE',
        '        SET tail.next TO n',
        '    SET tail TO n',
        '    INCREMENT count'
      ],
      map: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 8: 7, 9: 8 }
    },
    get: {
      java: [
        'public Integer get(int index) {',
        '    if (index < 0 || index >= size()) {',
        '        throw new IndexOutOfBoundsException();',
        '    }',
        '    if (index == count - 1) {',
        '        return tail.element;',
        '    }',
        '    Node aux = head;',
        '    int c = 0;',
        '    while (c < index) {',
        '        aux = aux.next;',
        '        c++;',
        '    }',
        '    return aux.element;',
        '}'
      ],
      pseudo: [
        'FUNCTION get(index)',
        '    IF index < 0 OR index >= count',
        '        RAISE INDEX ERROR',
        '    IF index EQUALS count - 1',
        '        RETURN tail.element',
        '    SET aux TO head',
        '    SET c TO 0',
        '    WHILE c < index',
        '        SET aux TO aux.next',
        '        INCREMENT c',
        '    RETURN aux.element'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 8: 6, 9: 7, 10: 8, 11: 9, 12: 10, 14: 11 }
    },
    set: {
      java: [
        'public Integer set(int index, Integer element) {',
        '    if (index < 0 || index >= count) {',
        '        throw new IndexOutOfBoundsException();',
        '    }',
        '    if (index == count - 1) {',
        '        Integer previous = tail.element;',
        '        tail.element = element;',
        '        return previous;',
        '    }',
        '    Node aux = head;',
        '    int c = 0;',
        '    while (c < index) {',
        '        aux = aux.next;',
        '        c++;',
        '    }',
        '    Integer previous = aux.element;',
        '    aux.element = element;',
        '    return previous;',
        '}'
      ],
      pseudo: [
        'FUNCTION set(index, element)',
        '    IF index < 0 OR index >= count',
        '        RAISE INDEX ERROR',
        '    IF index EQUALS count - 1',
        '        SET previous TO tail.element',
        '        SET tail.element TO element',
        '        RETURN previous',
        '    SET aux TO head',
        '    SET c TO 0',
        '    WHILE c < index',
        '        SET aux TO aux.next',
        '        INCREMENT c',
        '    SET previous TO aux.element',
        '    SET aux.element TO element',
        '    RETURN previous'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 10: 8, 11: 9, 12: 10, 13: 11, 14: 12, 16: 13, 17: 14, 18: 15 }
    },
    contains: {
      java: [],
      pseudo: [
        'FUNCTION contains(element)',
        '    SET aux TO head',
        '    WHILE aux IS NOT null',
        '        IF aux.element EQUALS element',
        '            RETURN true',
        '        SET aux TO aux.next',
        '    RETURN false'
      ],
      map: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 7: 6, 9: 7 }
    },
    indexOf: {
      java: [],
      pseudo: [
        'FUNCTION indexOf(element)',
        '    SET aux TO head',
        '    FOR i FROM 0 TO count - 1',
        '        IF aux.element EQUALS element',
        '            RETURN i',
        '        SET aux TO aux.next',
        '    RETURN -1'
      ],
      map: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 7: 6, 9: 7 }
    },
    countOccurrences: {
      java: [],
      pseudo: [
        'FUNCTION countOccurrences(element)',
        '    SET occurrences TO 0',
        '    SET current TO head',
        '    WHILE current IS NOT null',
        '        IF current.element EQUALS element',
        '            INCREMENT occurrences',
        '        SET current TO current.next',
        '    RETURN occurrences'
      ],
      map: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 8: 7, 10: 8 }
    },
    addAt: {
      java: [],
      pseudo: [
        'FUNCTION add(index, element)',
        '    IF index < 0 OR index > count',
        '        RAISE INDEX ERROR',
        '    CREATE n WITH element',
        '    IF index EQUALS 0',
        '        IF count EQUALS 0',
        '            SET tail TO n',
        '        ELSE',
        '            SET n.next TO head',
        '        SET head TO n',
        '    ELSE IF index EQUALS count',
        '        SET tail.next TO n',
        '        SET tail TO n',
        '    ELSE',
        '        SET ant TO head',
        '        FOR i FROM 0 TO index - 2',
        '            SET ant TO ant.next',
        '        SET n.next TO ant.next',
        '        SET ant.next TO n',
        '    INCREMENT count'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 12: 10, 13: 11, 14: 12, 15: 13, 16: 14, 17: 15, 18: 16, 19: 17, 21: 18, 22: 19, 24: 20 }
    },
    remove: {
      java: [],
      pseudo: [
        'FUNCTION remove(element)',
        '    IF count EQUALS 0',
        '        RETURN false',
        '    IF head.element EQUALS element',
        '        IF count EQUALS 1',
        '            SET tail TO null',
        '        SET head TO head.next',
        '        DECREMENT count',
        '        RETURN true',
        '    SET ant TO head',
        '    SET aux TO head.next',
        '    FOR i FROM 1 TO count - 1',
        '        IF aux.element EQUALS element',
        '            IF aux EQUALS tail',
        '                SET tail TO ant',
        '                SET tail.next TO null',
        '            ELSE',
        '                SET ant.next TO aux.next',
        '            DECREMENT count',
        '            RETURN true',
        '        SET aux TO aux.next',
        '        SET ant TO ant.next',
        '    RETURN false'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 9: 7, 10: 8, 11: 9, 13: 10, 14: 11, 15: 12, 16: 13, 17: 14, 18: 15, 19: 16, 20: 17, 21: 18, 23: 19, 24: 20, 26: 21, 27: 22, 29: 23 }
    },
    removeByIndex: {
      java: [],
      pseudo: [
        'FUNCTION removeByIndex(index)',
        '    IF index < 0 OR index >= count',
        '        RAISE INDEX ERROR',
        '    IF index EQUALS 0',
        '        SET removed TO head.element',
        '        SET head TO head.next',
        '        IF count EQUALS 1',
        '            SET tail TO null',
        '        DECREMENT count',
        '        RETURN removed',
        '    SET ant TO head',
        '    FOR i FROM 0 TO index - 2',
        '        SET ant TO ant.next',
        '    SET removed TO ant.next.element',
        '    IF index EQUALS count - 1',
        '        SET tail TO ant',
        '        SET tail.next TO null',
        '    ELSE',
        '        SET ant.next TO ant.next.next',
        '    DECREMENT count',
        '    RETURN removed'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 11: 9, 12: 10, 14: 11, 15: 12, 16: 13, 18: 14, 19: 15, 20: 16, 21: 17, 22: 18, 23: 19, 25: 20, 26: 21 }
    },
    subList: {
      java: [
        'public LinkedListOfInteger subList(int from, int to) {',
        '    if (from < 0 || to > size() || from >= to) {',
        '        throw new IndexOutOfBoundsException();',
        '    }',
        '    LinkedListOfInteger subList = new LinkedListOfInteger();',
        '    Node current = head;',
        '    int index = 0;',
        '    while (current != null) {',
        '        if (index >= from && index < to) {',
        '            subList.add(current.element);',
        '        }',
        '        current = current.next;',
        '        index++;',
        '    }',
        '    return subList;',
        '}'
      ],
      pseudo: [
        'FUNCTION subList(from, to)',
        '    IF from < 0 OR to > count OR from >= to',
        '        RAISE INDEX ERROR',
        '    CREATE subList AS EMPTY LIST',
        '    SET current TO head',
        '    SET index TO 0',
        '    WHILE current IS NOT null',
        '        IF index >= from AND index < to',
        '            CALL subList.add(current.element)',
        '        SET current TO current.next',
        '        INCREMENT index',
        '    RETURN subList'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 12: 10, 13: 11, 15: 12 }
    },
    reverse: {
      java: [
        'public void reverse() {',
        '    if (head == null || head.next == null) {',
        '        return;',
        '    }',
        '    Node prev = null;',
        '    Node current = head;',
        '    tail = head;',
        '    while (current != null) {',
        '        Node next = current.next;',
        '        current.next = prev;',
        '        prev = current;',
        '        current = next;',
        '    }',
        '    head = prev;',
        '}'
      ],
      pseudo: [
        'FUNCTION reverse()',
        '    IF head EQUALS null OR head.next EQUALS null',
        '        RETURN',
        '    SET prev TO null',
        '    SET current TO head',
        '    SET tail TO head',
        '    WHILE current IS NOT null',
        '        SET next TO current.next',
        '        SET current.next TO prev',
        '        SET prev TO current',
        '        SET current TO next',
        '    SET head TO prev'
      ],
      map: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11, 14: 12 }
    }
  };
  const step = (title, message, values, extra = {}) => ({
    title, message, values: clone(values), highlights: {}, pointers: {}, changedLinks: [], reversedLinks: [],
    detached: null, sublist: null, count: values.length, visits: 0, moves: 0, variables: {}, code: '', complexity: 'O(1)', complexityNote: '', ...extra
  });

  function invalidStep(values, message, variables) {
    return [step('Validar os parâmetros', message, values, {
      variables, code: 'throw new IndexOutOfBoundsException();', complexity: 'O(1)',
      complexityNote: 'A operação termina antes de percorrer ou alterar a lista.'
    })];
  }

  const configs = {
    append: {
      title: 'add(element)', eyebrow: 'Inserção no final', intro: 'Aloca um novo nodo e usa tail para encadeá-lo sem percorrer a lista.',
      value: { label: 'Elemento', default: 37 }, index: null, empty: true,
      build({ value, empty }) {
        const values = empty ? [] : [4, 9, 15];
        const steps = [step('Estado inicial', empty ? 'A lista não possui nodos: head e tail valem null.' : 'tail referencia diretamente o último nodo.', values, {
          pointers: empty ? { head: null, tail: null } : { head: 0, tail: values.length - 1 }, variables: { element: value, n: '—' }, code: 'public void add(Integer element)'
        })];
        steps.push(step('Alocar o novo nodo', `O nodo n recebe o elemento ${value} e next = null.`, values, {
          pointers: empty ? { head: null, tail: null } : { head: 0, tail: values.length - 1 }, detached: value, variables: { element: value, 'n.element': value, 'n.next': 'null' }, code: 'Node n = new Node(element);'
        }));
        if (empty) {
          steps.push(step('Definir head', 'Como a lista estava vazia, head passa a referenciar n.', [value], {
            highlights: { 0: 'write' }, pointers: { head: 0, tail: null }, count: 0, moves: 1, variables: { element: value, head: 'n', tail: 'null' }, code: 'if (head == null) { head = n; }'
          }));
        } else {
          steps.push(step('Encadear depois de tail', 'O next do antigo último nodo passa a referenciar n.', [...values, value], {
            highlights: { [values.length - 1]: 'write', [values.length]: 'write' }, pointers: { head: 0, tail: values.length - 1, n: values.length }, changedLinks: [values.length - 1], count: values.length, moves: 1,
            variables: { element: value, 'tail.next': 'n' }, code: 'tail.next = n;'
          }));
        }
        const finalValues = [...values, value];
        steps.push(step('Atualizar tail', 'tail passa a referenciar o novo último nodo.', finalValues, {
          highlights: { [finalValues.length - 1]: 'found' }, pointers: { head: 0, tail: finalValues.length - 1 }, count: values.length, moves: empty ? 2 : 2,
          variables: { element: value, tail: 'n' }, code: 'tail = n;'
        }));
        steps.push(step('Incrementar count', `A lista agora contém ${finalValues.length} nodo(s).`, finalValues, {
          pointers: { head: 0, tail: finalValues.length - 1 }, moves: empty ? 2 : 2, variables: { count: finalValues.length }, code: 'count++;', complexity: 'O(1)',
          complexityNote: 'Com tail, a inserção no final altera poucas referências, independentemente do tamanho da lista.'
        }));
        return steps;
      }
    },
    get: {
      title: 'get(index)', eyebrow: 'Acesso por posição', intro: 'Em uma lista encadeada, o índice não é um endereço: é preciso seguir next a partir de head.',
      value: null, index: { label: 'Índice', default: 2 },
      build({ index }) {
        const values = baseValues;
        if (index < 0 || index >= values.length) return invalidStep(values, `O índice ${index} não pertence ao intervalo [0, ${values.length - 1}].`, { index, count: values.length });
        const steps = [step('Validar o índice', 'O índice está dentro dos limites da lista.', values, { pointers: { head: 0, tail: values.length - 1 }, variables: { index, count: values.length }, code: 'if (index < 0 || index >= size()) throw ...;' })];
        if (index === values.length - 1) {
          steps.push(step('Usar o acesso direto a tail', `O elemento ${values[index]} está no último nodo.`, values, { highlights: { [index]: 'found' }, pointers: { head: 0, tail: index }, variables: { index, resultado: values[index] }, code: 'if (index == count - 1) return tail.element;', complexity: 'O(1)', complexityNote: 'Este caso é constante por causa de tail; no caso geral, get é O(n).' }));
          return steps;
        }
        for (let i = 0; i <= index; i++) steps.push(step(i === 0 ? 'Iniciar o percurso' : 'Avançar aux', i === index ? `aux chegou ao índice ${index}.` : `aux referencia o nodo do índice ${i}; ainda não chegamos ao destino.`, values, { highlights: { [i]: i === index ? 'found' : 'read' }, pointers: { head: 0, tail: values.length - 1, aux: i }, visits: i + 1, variables: { index, c: i, 'aux.element': values[i] }, code: i === 0 ? 'Node aux = head; int c = 0;' : 'aux = aux.next; c++;', complexity: 'O(n)', complexityNote: 'No pior caso, o percurso visita todos os nodos.' }));
        steps.push(step('Retornar o elemento', `O valor armazenado na posição ${index} é ${values[index]}.`, values, { highlights: { [index]: 'found' }, pointers: { aux: index, head: 0, tail: values.length - 1 }, visits: index + 1, variables: { index, c: index, resultado: values[index] }, code: 'return aux.element;', complexity: 'O(n)', complexityNote: 'O custo é proporcional à posição acessada.' }));
        return steps;
      }
    },
    set: {
      title: 'set(index, element)', eyebrow: 'Substituição', intro: 'Percorre até o nodo desejado, guarda o valor anterior e substitui somente element.',
      value: { label: 'Novo elemento', default: 99 }, index: { label: 'Índice', default: 2 },
      build({ value, index }) {
        const values = clone(baseValues);
        if (index < 0 || index >= values.length) return invalidStep(values, `O índice ${index} é inválido para set.`, { index, count: values.length });
        const steps = [step('Validar o índice', 'A posição existe na lista.', values, { pointers: { head: 0, tail: values.length - 1 }, variables: { index, element: value }, code: 'if (index < 0 || index >= count) throw ...;' })];
        const directTail = index === values.length - 1;
        if (!directTail) for (let i = 0; i <= index; i++) steps.push(step(i ? 'Avançar aux' : 'Iniciar o percurso', i === index ? 'aux chegou ao nodo que será alterado.' : `Visitando o índice ${i}.`, values, { highlights: { [i]: 'read' }, pointers: { head: 0, tail: values.length - 1, aux: i }, visits: i + 1, variables: { index, c: i, 'aux.element': values[i] }, code: i ? 'aux = aux.next; c++;' : 'Node aux = head; int c = 0;', complexity: 'O(n)' }));
        const old = values[index]; values[index] = value;
        steps.push(step('Substituir element', `O valor ${old} é guardado e substituído por ${value}. A referência next não muda.`, values, { highlights: { [index]: 'write' }, pointers: { head: 0, tail: values.length - 1, [directTail ? 'tail' : 'aux']: index }, visits: directTail ? 0 : index + 1, variables: { index, element: value, anterior: old }, code: directTail ? 'tail.element = element;' : 'aux.element = element;', complexity: directTail ? 'O(1)' : 'O(n)', complexityNote: directTail ? 'A otimização usa tail para a última posição.' : 'O percurso domina o custo; a escrita é constante.' }));
        steps.push(step('Retornar o valor anterior', `set retorna ${old}.`, values, { highlights: { [index]: 'found' }, pointers: { head: 0, tail: values.length - 1 }, visits: directTail ? 0 : index + 1, variables: { resultado: old }, code: 'return auxElem;', complexity: directTail ? 'O(1)' : 'O(n)' }));
        return steps;
      }
    },
    contains: {
      title: 'contains(element)', eyebrow: 'Busca por valor', intro: 'Compara o valor buscado com cada element e encerra assim que encontrar uma igualdade.',
      value: { label: 'Elemento', default: 22 }, index: null,
      build({ value }) { return buildSearch(value, false); }
    },
    indexOf: {
      title: 'indexOf(element)', eyebrow: 'Busca da posição', intro: 'Percorre a lista e associa cada nodo visitado ao índice corrente.',
      value: { label: 'Elemento', default: 22 }, index: null,
      build({ value }) { return buildSearch(value, true); }
    },
    countOccurrences: {
      title: 'countOccurrences(element)', eyebrow: 'Contagem', intro: 'A contagem exige visitar todos os nodos, mesmo depois da primeira ocorrência.',
      value: { label: 'Elemento', default: 4 }, index: null,
      build({ value }) {
        const values = duplicateValues, steps = [step('Inicializar a contagem', 'current começa em head e ocorrências começa em zero.', values, { pointers: { head: 0, tail: values.length - 1, current: 0 }, variables: { element: value, ocorrencias: 0 }, code: 'int count = 0; Node current = head;' })];
        let occurrences = 0;
        values.forEach((item, i) => {
          const match = item === value; if (match) occurrences++;
          steps.push(step('Comparar o elemento', match ? `${item} é igual a ${value}; a contagem sobe para ${occurrences}.` : `${item} é diferente de ${value}; a contagem permanece ${occurrences}.`, values, { highlights: { [i]: match ? 'found' : 'read' }, pointers: { head: 0, tail: values.length - 1, current: i }, visits: i + 1, variables: { element: value, 'current.element': item, ocorrencias: occurrences }, code: match ? 'if (current.element.equals(element)) count++;' : 'current = current.next;', complexity: 'O(n)' }));
        });
        steps.push(step('Retornar a contagem', `Foram encontradas ${occurrences} ocorrência(s) de ${value}.`, values, { pointers: { head: 0, tail: values.length - 1, current: null }, highlights: Object.fromEntries(values.map((v, i) => v === value ? [i, 'found'] : null).filter(Boolean)), visits: values.length, variables: { element: value, ocorrencias: occurrences, current: 'null' }, code: 'return count;', complexity: 'O(n)', complexityNote: 'Todos os nodos precisam ser examinados.' }));
        return steps;
      }
    },
    addAt: {
      title: 'add(index, element)', eyebrow: 'Inserção por índice', intro: 'Os casos de início, meio e fim atualizam combinações diferentes de head, tail e next.',
      value: { label: 'Elemento', default: 12 }, index: { label: 'Índice', default: 2 },
      build({ value, index }) {
        const values = [4, 9, 15, 22];
        if (index < 0 || index > values.length) return invalidStep(values, `Para inserir, o índice deve pertencer a [0, ${values.length}].`, { index, count: values.length });
        const steps = [step('Validar e alocar', `O índice ${index} é válido e o nodo n recebe ${value}.`, values, { pointers: { head: 0, tail: values.length - 1 }, detached: value, variables: { index, element: value, 'n.next': 'null' }, code: 'Node n = new Node(element);' })];
        if (index === 0) {
          steps.push(step('Ligar n ao antigo head', 'n.next recebe a referência do primeiro nodo atual.', values, { pointers: { head: 0, tail: values.length - 1 }, detached: value, changedLinks: [], moves: 1, variables: { 'n.next': 'head' }, code: 'n.next = head;' }));
          const result = [value, ...values];
          steps.push(step('Atualizar head', 'head passa a referenciar n.', result, { highlights: { 0: 'write' }, pointers: { head: 0, tail: result.length - 1 }, changedLinks: [0], count: values.length, moves: 2, variables: { head: 'n' }, code: 'head = n;' }));
          steps.push(step('Incrementar count', 'A inserção no início está concluída.', result, { pointers: { head: 0, tail: result.length - 1 }, moves: 2, variables: { count: result.length }, code: 'count++;', complexity: 'O(1)', complexityNote: 'Inserir no início não exige percurso.' }));
          return steps;
        }
        if (index === values.length) {
          const result = [...values, value];
          steps.push(step('Encadear após tail', 'tail.next passa a referenciar n.', result, { highlights: { [values.length - 1]: 'write', [values.length]: 'write' }, pointers: { head: 0, tail: values.length - 1, n: values.length }, changedLinks: [values.length - 1], count: values.length, moves: 1, variables: { 'tail.next': 'n' }, code: 'tail.next = n;' }));
          steps.push(step('Atualizar tail e count', 'n é o novo último nodo.', result, { highlights: { [values.length]: 'found' }, pointers: { head: 0, tail: values.length }, moves: 2, variables: { tail: 'n', count: result.length }, code: 'tail = n; count++;', complexity: 'O(1)', complexityNote: 'Inserir no fim é constante porque tail é mantido.' }));
          return steps;
        }
        for (let i = 0; i < index; i++) steps.push(step(i ? 'Avançar ant' : 'Iniciar em head', i === index - 1 ? 'ant chegou ao nodo anterior à posição de inserção.' : `Visitando o índice ${i}.`, values, { highlights: { [i]: 'read' }, pointers: { head: 0, tail: values.length - 1, ant: i }, detached: value, visits: i + 1, variables: { index, i, 'ant.element': values[i] }, code: i ? 'ant = ant.next;' : 'Node ant = head;', complexity: 'O(n)' }));
        steps.push(step('Ligar n ao sucessor', `n.next recebe a referência para o nodo ${values[index]}.`, values, { highlights: { [index]: 'read' }, pointers: { head: 0, tail: values.length - 1, ant: index - 1 }, detached: value, visits: index, moves: 1, variables: { 'n.next': 'ant.next' }, code: 'n.next = ant.next;' }));
        const result = [...values.slice(0, index), value, ...values.slice(index)];
        steps.push(step('Ligar ant a n', 'ant.next é redirecionado para o novo nodo, preservando o restante da lista.', result, { highlights: { [index - 1]: 'write', [index]: 'write' }, pointers: { head: 0, tail: result.length - 1, ant: index - 1, n: index }, changedLinks: [index - 1, index], visits: index, moves: 2, variables: { 'ant.next': 'n', count: result.length }, code: 'ant.next = n; count++;', complexity: 'O(n)', complexityNote: 'O percurso até o predecessor domina o custo.' }));
        return steps;
      }
    },
    remove: {
      title: 'remove(element)', eyebrow: 'Remoção por valor', intro: 'Mantém ant e aux durante a busca para reconectar a lista quando a primeira ocorrência é encontrada.',
      value: { label: 'Elemento', default: 15 }, index: null,
      build({ value }) { return buildRemoval(value, null); }
    },
    removeByIndex: {
      title: 'removeByIndex(index)', eyebrow: 'Remoção por índice', intro: 'Localiza o predecessor da posição e atualiza head, tail ou next conforme o caso.',
      value: null, index: { label: 'Índice', default: 2 },
      build({ index }) { return buildRemoval(null, index); }
    },
    subList: {
      title: 'subList(from, to)', eyebrow: 'Cópia de intervalo', intro: 'Percorre a lista original e adiciona à nova lista apenas o intervalo [from, to).',
      value: { label: 'Até (exclusivo)', default: 4 }, index: { label: 'De (inclusivo)', default: 1 },
      build({ value: to, index: from }) {
        const values = baseValues;
        if (from < 0 || to > values.length || from >= to) return invalidStep(values, `O intervalo [${from}, ${to}) é inválido.`, { from, to, count: values.length });
        const steps = [step('Criar a sublista vazia', `O intervalo válido é [${from}, ${to}).`, values, { pointers: { head: 0, tail: values.length - 1, current: 0 }, sublist: [], variables: { from, to, index: 0 }, code: 'LinkedListOfInteger subList = new LinkedListOfInteger();' })];
        const result = [];
        values.forEach((item, i) => {
          const copy = i >= from && i < to; if (copy) result.push(item);
          steps.push(step(copy ? 'Copiar o elemento' : 'Avançar sem copiar', copy ? `O índice ${i} pertence ao intervalo; ${item} é adicionado à sublista.` : `O índice ${i} está fora do intervalo.`, values, { highlights: { [i]: copy ? 'found' : 'read' }, pointers: { head: 0, tail: values.length - 1, current: i }, sublist: clone(result), visits: i + 1, moves: Math.max(0, result.length * 2 - 1), variables: { from, to, index: i, 'current.element': item }, code: copy ? 'subList.add(current.element);' : 'current = current.next; index++;', complexity: 'O(n)' }));
        });
        steps.push(step('Retornar a sublista', `A nova lista contém [${result.join(', ')}].`, values, { pointers: { head: 0, tail: values.length - 1, current: null }, sublist: result, visits: values.length, moves: Math.max(0, result.length * 2 - 1), variables: { resultado: `[${result.join(', ')}]` }, code: 'return subList;', complexity: 'O(n)', complexityNote: 'A implementação percorre toda a lista original e cria novos nodos para o intervalo.' }));
        return steps;
      }
    },
    reverse: {
      title: 'reverse()', eyebrow: 'Inversão do encadeamento', intro: 'Cada referência next é invertida sem criar novos nodos.', value: null, index: null,
      build() {
        const values = baseValues, steps = [step('Inicializar os ponteiros', 'prev começa em null, current em head e tail passa a ser o antigo head.', values, { pointers: { head: 0, tail: 0, prev: null, current: 0 }, variables: { prev: 'null', current: values[0], next: '—' }, moves: 1, code: 'Node prev = null; Node current = head; tail = head;' })];
        for (let i = 0; i < values.length; i++) {
          const next = i + 1 < values.length ? i + 1 : null;
          steps.push(step('Guardar o próximo nodo', next === null ? 'current é o último nodo; next recebe null.' : `next guarda a referência para o nodo ${values[next]}.`, values, { highlights: { [i]: 'read' }, pointers: { head: 0, tail: 0, prev: i ? i - 1 : null, current: i, next }, reversedLinks: Array.from({ length: i }, (_, k) => k), visits: i + 1, moves: i + 1, variables: { prev: i ? values[i - 1] : 'null', current: values[i], next: next === null ? 'null' : values[next] }, code: 'Node next = current.next;', complexity: 'O(n)' }));
          steps.push(step('Inverter current.next', `O next do nodo ${values[i]} passa a apontar para ${i ? values[i - 1] : 'null'}.`, values, { highlights: { [i]: 'write' }, pointers: { head: 0, tail: 0, prev: i ? i - 1 : null, current: i, next }, reversedLinks: Array.from({ length: i + 1 }, (_, k) => k), visits: i + 1, moves: i + 2, variables: { 'current.next': i ? values[i - 1] : 'null' }, code: 'current.next = prev;', complexity: 'O(n)' }));
          steps.push(step('Avançar prev e current', next === null ? 'current chega a null; o laço termina.' : 'prev assume current e current avança para o next salvo.', values, { pointers: { head: 0, tail: 0, prev: i, current: next }, reversedLinks: Array.from({ length: i + 1 }, (_, k) => k), visits: i + 1, moves: i + 2, variables: { prev: values[i], current: next === null ? 'null' : values[next] }, code: 'prev = current; current = next;', complexity: 'O(n)' }));
        }
        const result = clone(values).reverse();
        steps.push(step('Atualizar head', 'prev referencia o antigo último nodo, que agora é o primeiro.', result, { highlights: { 0: 'found' }, pointers: { head: 0, tail: result.length - 1, prev: 0, current: null }, visits: values.length, moves: values.length + 2, variables: { head: 'prev', tail: result[result.length - 1] }, code: 'head = prev;', complexity: 'O(n)', complexityNote: 'Cada nodo tem sua referência next alterada exatamente uma vez.' }));
        return steps;
      }
    }
  };

  function buildSearch(value, returnIndex) {
    const values = baseValues, name = returnIndex ? 'indexOf' : 'contains';
    const steps = [step('Iniciar em head', 'aux referencia o primeiro nodo da lista.', values, { pointers: { head: 0, tail: values.length - 1, aux: 0 }, variables: { element: value, i: returnIndex ? 0 : '—' }, code: returnIndex ? 'Node aux = head; int i = 0;' : 'Node aux = head;' })];
    const found = values.indexOf(value);
    const limit = found === -1 ? values.length : found + 1;
    for (let i = 0; i < limit; i++) {
      const match = values[i] === value;
      steps.push(step('Comparar o elemento', match ? `${values[i]} é igual a ${value}; a busca termina.` : `${values[i]} é diferente de ${value}; aux avança para next.`, values, { highlights: { [i]: match ? 'found' : 'read' }, pointers: { head: 0, tail: values.length - 1, aux: i }, visits: i + 1, variables: { element: value, i: returnIndex ? i : '—', 'aux.element': values[i], resultado: match ? (returnIndex ? i : true) : '—' }, code: match ? `return ${returnIndex ? 'i' : 'true'};` : 'aux = aux.next;', complexity: 'O(n)' }));
    }
    if (found === -1) steps.push(step('Chegar ao fim', `aux chegou a null; ${value} não está na lista.`, values, { pointers: { head: 0, tail: values.length - 1, aux: null }, visits: values.length, variables: { element: value, resultado: returnIndex ? -1 : false }, code: `return ${returnIndex ? '-1' : 'false'};`, complexity: 'O(n)', complexityNote: 'Quando o elemento não existe, todos os nodos são visitados.' }));
    else steps[steps.length - 1].complexityNote = `A busca parou após ${found + 1} comparação(ões); no pior caso, ${name} é O(n).`;
    return steps;
  }

  function buildRemoval(element, requestedIndex) {
    const values = clone(baseValues);
    const byIndex = requestedIndex !== null;
    const index = byIndex ? requestedIndex : values.indexOf(element);
    if (byIndex && (index < 0 || index >= values.length)) return invalidStep(values, `O índice ${index} é inválido para remoção.`, { index, count: values.length });
    if (!byIndex && index === -1) {
      const steps = [];
      values.forEach((item, i) => steps.push(step('Procurar a ocorrência', `${item} é diferente de ${element}; os ponteiros avançam.`, values, { highlights: { [i]: 'read' }, pointers: { head: 0, tail: values.length - 1, ant: i ? i - 1 : null, aux: i }, visits: i + 1, variables: { element, i, 'aux.element': item }, code: 'aux = aux.next; ant = ant.next;', complexity: 'O(n)' })));
      steps.push(step('Elemento ausente', `${element} não foi removido.`, values, { pointers: { head: 0, tail: values.length - 1, aux: null, ant: values.length - 1 }, visits: values.length, variables: { resultado: false }, code: 'return false;', complexity: 'O(n)', complexityNote: 'A busca percorreu a lista inteira.' }));
      return steps;
    }
    const steps = [step(byIndex ? 'Validar o índice' : 'Iniciar a busca', byIndex ? `A posição ${index} existe.` : `Procurando a primeira ocorrência de ${element}.`, values, { pointers: { head: 0, tail: values.length - 1, aux: byIndex ? null : 0 }, variables: byIndex ? { index, count: values.length } : { element }, code: byIndex ? 'if (index < 0 || index >= size()) throw ...;' : 'Node ant = head; Node aux = head.next;' })];
    if (index === 0) {
      steps.push(step('Remover o primeiro nodo', 'head avança para head.next.', values, { highlights: { 0: 'read' }, pointers: { head: 0, tail: values.length - 1 }, visits: 1, variables: { removido: values[0] }, code: 'head = head.next;' }));
      const result = values.slice(1);
      steps.push(step('Atualizar a lista', `O nodo ${values[0]} ficou fora do encadeamento.`, result, { highlights: { 0: 'found' }, pointers: { head: 0, tail: result.length - 1 }, visits: 1, moves: 1, variables: { count: result.length, resultado: byIndex ? values[0] : true }, code: 'count--; return ...;', complexity: 'O(1)', complexityNote: 'Remover o primeiro nodo exige apenas atualizar head.' }));
      return steps;
    }
    for (let i = 1; i <= index; i++) steps.push(step('Avançar pelos nodos', i === index ? `aux chegou ao nodo ${values[i]} que será removido.` : `aux visita o índice ${i}.`, values, { highlights: { [i]: i === index ? 'found' : 'read' }, pointers: { head: 0, tail: values.length - 1, ant: i - 1, aux: i }, visits: i + 1, variables: byIndex ? { index, i, 'ant.element': values[i - 1] } : { element, i, 'aux.element': values[i] }, code: byIndex ? 'ant = ant.next;' : 'aux = aux.next; ant = ant.next;', complexity: 'O(n)' }));
    const removed = values[index], result = [...values.slice(0, index), ...values.slice(index + 1)];
    if (index === values.length - 1) {
      steps.push(step('Atualizar tail', `tail recua para o nodo ${values[index - 1]} e seu next recebe null.`, result, { highlights: { [result.length - 1]: 'write' }, pointers: { head: 0, tail: result.length - 1, ant: result.length - 1 }, count: values.length, visits: index + 1, moves: 2, variables: { removido: removed, tail: values[index - 1] }, code: 'tail = ant; tail.next = null;', complexity: 'O(n)' }));
    } else {
      steps.push(step('Desviar do nodo removido', `ant.next passa a apontar para ${values[index + 1]}; o nodo ${removed} fica fora da cadeia.`, result, { highlights: { [index - 1]: 'write', [index]: 'found' }, pointers: { head: 0, tail: result.length - 1, ant: index - 1 }, changedLinks: [index - 1], count: values.length, visits: index + 1, moves: 1, variables: { removido: removed, 'ant.next': values[index + 1] }, code: 'ant.next = ant.next.next;', complexity: 'O(n)' }));
    }
    steps.push(step('Decrementar count', `A lista agora contém ${result.length} nodos.`, result, { pointers: { head: 0, tail: result.length - 1 }, visits: index + 1, moves: index === values.length - 1 ? 2 : 1, variables: { count: result.length, resultado: byIndex ? removed : true }, code: 'count--; return ...;', complexity: 'O(n)', complexityNote: 'O custo é dominado pelo percurso até a posição ou ocorrência.' }));
    return steps;
  }

  const config = configs[operation];
  if (!config) return;
  const parameterRanges = {
    get: { index: [0, baseValues.length - 1] },
    set: { index: [0, baseValues.length - 1], indexFirst: true },
    addAt: { index: [0, 4] },
    removeByIndex: { index: [0, baseValues.length - 1] },
    subList: { index: [0, baseValues.length - 1], value: [1, baseValues.length] }
  };
  const parameterRange = parameterRanges[operation] || {};
  let steps = [], current = 0;
  const sourceCode = codeCatalog[operation];
  const codeOutput = $('code');
  const formula = codeOutput.closest('.formula');
  const allowsJava = ['append', 'get', 'set'].includes(operation);
  const studentPseudoHighlights = {
    contains: { 'Iniciar em head': [2], 'Comparar o elemento': [3, 4, 5, 6], 'Chegar ao fim': [7] },
    indexOf: { 'Iniciar em head': [2], 'Comparar o elemento': [3, 4, 5, 6], 'Chegar ao fim': [7] },
    countOccurrences: { 'Inicializar a contagem': [2, 3], 'Comparar o elemento': [4, 5, 6, 7], 'Retornar a contagem': [8] },
    addAt: {
      'Validar os parâmetros': [2, 3], 'Validar e alocar': [2, 3, 4], 'Ligar n ao antigo head': [9],
      'Atualizar head': [10], 'Incrementar count': [20], 'Encadear após tail': [12],
      'Atualizar tail e count': [13, 20], 'Iniciar em head': [15, 16], 'Avançar ant': [16, 17],
      'Ligar n ao sucessor': [18], 'Ligar ant a n': [19, 20]
    },
    remove: {
      'Iniciar a busca': [10, 11], 'Procurar a ocorrência': [12, 13, 21, 22], 'Elemento ausente': [23],
      'Remover o primeiro nodo': [4, 5, 6, 7], 'Atualizar a lista': [8, 9],
      'Avançar pelos nodos': [12, 13, 21, 22], 'Atualizar tail': [14, 15, 16],
      'Desviar do nodo removido': [17, 18], 'Decrementar count': [19, 20]
    },
    removeByIndex: {
      'Validar os parâmetros': [2, 3], 'Validar o índice': [2, 3], 'Remover o primeiro nodo': [4, 5, 6, 7, 8],
      'Atualizar a lista': [9, 10], 'Avançar pelos nodos': [11, 12, 13], 'Atualizar tail': [14, 15, 16, 17],
      'Desviar do nodo removido': [18, 19], 'Decrementar count': [20, 21]
    }
  };
  const codeLanguageKey = 'alest-linked-code-language';
  let codeLanguage = 'pseudo';
  try {
    if (allowsJava && localStorage.getItem(codeLanguageKey) === 'java') codeLanguage = 'java';
  } catch {
    // O pseudocódigo continua sendo o padrão quando o armazenamento está indisponível.
  }
  const codeLanguageButtons = [];
  if (sourceCode && allowsJava) {
    const codeToolbar = document.createElement('div');
    codeToolbar.className = 'code-toolbar';
    const codeToolbarLabel = document.createElement('span');
    codeToolbarLabel.textContent = 'Representação';
    const codeSwitch = document.createElement('div');
    codeSwitch.className = 'code-switch';
    codeSwitch.setAttribute('role', 'group');
    codeSwitch.setAttribute('aria-label', 'Representação do algoritmo');
    for (const [language, label] of [['pseudo', 'Pseudocódigo'], ['java', 'Java']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.codeLanguage = language;
      button.textContent = label;
      button.addEventListener('click', () => {
        codeLanguage = language;
        try { localStorage.setItem(codeLanguageKey, language); } catch { /* alternância local */ }
        render();
      });
      codeLanguageButtons.push(button);
      codeSwitch.appendChild(button);
    }
    codeToolbar.append(codeToolbarLabel, codeSwitch);
    formula.insertAdjacentElement('beforebegin', codeToolbar);
  }
  if (sourceCode) formula.classList.add('formula-full');

  function configurePage() {
    $('title').textContent = config.title; $('eyebrow').textContent = config.eyebrow; $('intro').textContent = config.intro;
    if ($('brandOperation')) $('brandOperation').textContent = config.title;
    const valueField = $('valueField'), indexField = $('indexField'), emptyField = $('emptyField');
    valueField.hidden = !config.value; indexField.hidden = !config.index; emptyField.hidden = !config.empty;
    emptyField.style.display = config.empty ? '' : 'none';
    if (config.value) {
      const range = parameterRange.value;
      $('valueLabel').textContent = range ? `${config.value.label} · válido: ${range[0]} a ${range[1]}` : config.value.label;
      $('valueInput').value = config.value.default;
      if (range) { $('valueInput').min = range[0]; $('valueInput').max = range[1]; }
    }
    if (config.index) {
      const range = parameterRange.index;
      $('indexLabel').textContent = range ? `${config.index.label} · válido: ${range[0]} a ${range[1]}` : config.index.label;
      $('indexInput').value = config.index.default;
      if (range) { $('indexInput').min = range[0]; $('indexInput').max = range[1]; }
    }
    if (parameterRange.indexFirst) indexField.style.order = '-1';
  }

  function parameters() {
    return {
      value: config.value ? Number($('valueInput').value) : null,
      index: config.index ? Number($('indexInput').value) : null,
      empty: config.empty ? $('emptyInput').checked : false
    };
  }

  function prepare() { steps = config.build(parameters()); current = 0; render(); }

  function pointerClass(name) {
    if (['aux', 'current', 'next', 'ant'].includes(name)) return 'read';
    if (name === 'n') return 'write';
    if (name === 'resultado') return 'found';
    return 'neutral';
  }

  function renderNodes(state) {
    const container = $('nodes'); container.innerHTML = '';
    state.values.forEach((value, index) => {
      const node = document.createElement('div');
      node.className = `linked-node ${state.highlights[index] || ''}`.trim();
      node.innerHTML = `<span class="node-index">${index}</span><span class="node-element">${value}</span><span class="node-next">next</span><span class="node-pointers"></span>`;
      const pointerBox = node.querySelector('.node-pointers');
      Object.entries(state.pointers).filter(([, target]) => target === index).forEach(([name]) => {
        const badge = document.createElement('span'); badge.className = `node-pointer ${pointerClass(name)}`; badge.textContent = name; pointerBox.appendChild(badge);
      });
      container.appendChild(node);
      if (index < state.values.length - 1) {
        const arrow = document.createElement('span');
        const changed = state.changedLinks.includes(index) ? ' changed' : '';
        const reversed = state.reversedLinks.includes(index) ? ' reversed' : '';
        arrow.className = `link-arrow${changed}${reversed}`; container.appendChild(arrow);
      }
    });
    if (state.values.length) { const nil = document.createElement('span'); nil.className = 'link-null'; nil.textContent = 'null'; container.appendChild(nil); }
    else { const empty = document.createElement('span'); empty.className = 'sublist-empty'; empty.textContent = 'head → null'; container.appendChild(empty); }
    const nullNames = Object.entries(state.pointers).filter(([, target]) => target === null).map(([name]) => name);
    if (nullNames.length) {
      const box = document.createElement('span'); box.className = 'null-pointers';
      nullNames.forEach(name => { const badge = document.createElement('span'); badge.className = `node-pointer ${pointerClass(name)}`; badge.textContent = `${name} → null`; box.appendChild(badge); });
      container.appendChild(box);
    }
    const oldDetached = document.querySelector('.new-node-area'); if (oldDetached) oldDetached.remove();
    if (state.detached !== null) {
      const detached = document.createElement('div'); detached.className = 'new-node-area';
      detached.innerHTML = `n (desconectado): <span class="node-pointer write">${state.detached} | next → null</span>`;
      document.querySelector('.linked-wrap').appendChild(detached);
    }
    container.setAttribute('aria-label', state.values.length ? `Lista encadeada: ${state.values.join(', ')}. Ponteiros: ${Object.entries(state.pointers).map(([k, v]) => `${k} em ${v === null ? 'null' : `índice ${v}`}`).join(', ')}.` : 'Lista encadeada vazia.');
  }

  function renderSublist(state) {
    const view = $('sublistView'); view.hidden = state.sublist === null;
    if (state.sublist === null) return;
    view.innerHTML = '<h3>Nova sublista</h3><div class="sublist-nodes"></div>';
    const row = view.querySelector('.sublist-nodes');
    if (!state.sublist.length) { row.innerHTML = '<span class="sublist-empty">vazia</span>'; return; }
    state.sublist.forEach((value, index) => {
      const node = document.createElement('span'); node.className = 'sublist-node'; node.textContent = value; row.appendChild(node);
      if (index < state.sublist.length - 1) { const arrow = document.createElement('span'); arrow.className = 'sublist-arrow'; row.appendChild(arrow); }
    });
  }

  function renderVariables(state) {
    const variables = $('variables'); variables.innerHTML = '';
    const currentParameters = parameters();
    const persistentVariables = { count: state.count };
    if (operation === 'subList') {
      persistentVariables.from = currentParameters.index;
      persistentVariables.to = currentParameters.value;
    } else {
      if (config.index) persistentVariables.index = currentParameters.index;
      if (config.value) persistentVariables.element = currentParameters.value;
    }
    Object.entries({ ...persistentVariables, ...state.variables }).forEach(([name, value]) => {
      const item = document.createElement('div'); item.className = 'variable-item';
      item.innerHTML = `<span class="variable-name">${name}</span><strong class="variable-value">${value}</strong>`; variables.appendChild(item);
    });
  }

  function normalizeCode(line) {
    return line.toLowerCase().replace(/\/\/.*$/, '').replace(/[^a-z0-9]/g, '');
  }

  function activeJavaLines(state) {
    const snippet = normalizeCode(state.code || '');
    if (!snippet) return [];
    return sourceCode.java.flatMap((line, index) => {
      const candidate = normalizeCode(line);
      return candidate.length >= 5 && snippet.includes(candidate) ? [index + 1] : [];
    });
  }

  function renderCode(state) {
    const javaLines = activeJavaLines(state);
    const showingJava = allowsJava && codeLanguage === 'java';
    const activeLines = showingJava
      ? javaLines
      : allowsJava
        ? [...new Set(javaLines.map(line => sourceCode.map[line]).filter(Boolean))]
        : studentPseudoHighlights[operation]?.[state.title] || [];
    const displayedCode = showingJava ? sourceCode.java : sourceCode.pseudo;
    codeOutput.innerHTML = '';
    displayedCode.forEach((sourceLine, index) => {
      const line = document.createElement('span');
      line.className = 'code-line';
      if (activeLines.includes(index + 1)) {
        line.classList.add('active');
        line.setAttribute('aria-current', 'step');
      }
      line.textContent = sourceLine || '\u00a0';
      codeOutput.appendChild(line);
    });
    formula.style.setProperty('--code-lines', displayedCode.length);
    codeLanguageButtons.forEach(button => {
      const selected = button.dataset.codeLanguage === codeLanguage;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  function render() {
    const state = steps[current]; if (!state) return;
    renderNodes(state); renderSublist(state); renderVariables(state);
    $('visits').textContent = state.visits; $('moves').textContent = state.moves;
    $('stepTitle').textContent = state.title; $('stepMessage').textContent = state.message; renderCode(state);
    $('complexity').textContent = state.complexity; $('complexityNote').textContent = state.complexityNote || 'Observe quais referências e nodos participam desta etapa.';
    $('progress').textContent = `Etapa ${current + 1} de ${steps.length}`;
    $('previous').disabled = current === 0; $('next').disabled = current === steps.length - 1;
    $('next').textContent = current === steps.length - 1 ? 'Concluído' : 'Próximo passo';
  }

  configurePage(); prepare();
  $('prepare').addEventListener('click', prepare);
  $('valueInput').addEventListener('change', prepare);
  $('indexInput').addEventListener('change', prepare);
  $('emptyInput').addEventListener('change', prepare);
  $('previous').addEventListener('click', () => { if (current > 0) { current--; render(); } });
  $('next').addEventListener('click', () => { if (current < steps.length - 1) { current++; render(); } });
})();
