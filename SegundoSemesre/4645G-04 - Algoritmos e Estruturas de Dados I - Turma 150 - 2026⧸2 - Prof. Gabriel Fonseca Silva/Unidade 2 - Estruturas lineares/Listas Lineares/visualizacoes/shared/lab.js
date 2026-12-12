(() => {
  const configs = {
    append: {
      eyebrow: '01.1 · INSERÇÃO NO FINAL',
      title: 'add(element)',
      intro: 'Inserção ao final, com redimensionamento quando o arranjo está cheio.',
      fullCode: [
        'public void add(Integer element) {',
        '    if (count == data.length)',
        '        setCapacity(data.length * 2);',
        '    data[count] = element;',
        '    count++;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION add(element)',
        '    IF count EQUALS LENGTH(data)',
        '        CALL setCapacity(LENGTH(data) * 2)',
        '    SET data[count] TO element',
        '    INCREMENT count'
      ],
      value: 21,
      showValue: true,
      showFull: true
    },
    insert: {
      eyebrow: '01.2 · INSERÇÃO POR ÍNDICE',
      title: 'add(index, element)',
      intro: 'Inserção em uma posição específica, com deslocamento dos elementos para a direita.',
      fullCode: [
        'public void add(int index, Integer element) {',
        '    if ((index < 0) || (index > count))',
        '        throw new IndexOutOfBoundsException();',
        '    if (count == data.length) {',
        '        setCapacity(data.length * 2);',
        '    }',
        '    for (int i = count; i > index; i--) {',
        '        data[i] = data[i - 1];',
        '    }',
        '    data[index] = element;',
        '    count++;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION add(index, element)',
        '    IF index < 0 OR index > count',
        '        RAISE INDEX ERROR',
        '    IF count EQUALS LENGTH(data)',
        '        CALL setCapacity(LENGTH(data) * 2)',
        '    FOR i FROM count DOWN TO index + 1',
        '        SET data[i] TO data[i - 1]',
        '    SET data[index] TO element',
        '    INCREMENT count'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 7: 6, 8: 7, 10: 8, 11: 9 },
      value: 7,
      index: 2,
      showValue: true,
      showIndex: true,
      showFull: true
    },
    capacity: {
      eyebrow: '01.3 · REDIMENSIONAMENTO',
      title: 'setCapacity(newCapacity)',
      intro: 'Alteração da capacidade por meio da criação, cópia e substituição do arranjo.',
      fullCode: [
        'private void setCapacity(int newCapacity) {',
        '    if (newCapacity == data.length)',
        '        return;',
        '',
        '    Integer[] newData = new Integer[newCapacity];',
        '    int min = 0;',
        '    if (data.length < newCapacity) {',
        '        min = data.length;',
        '    } else {',
        '        min = newCapacity;',
        '    }',
        '    for (int i = 0; i < min; i++) {',
        '        newData[i] = data[i];',
        '    }',
        '    data = newData;',
        '    count = Math.min(count, newCapacity);',
        '}'
      ],
      pseudoCode: [
        'FUNCTION setCapacity(newCapacity)',
        '    IF newCapacity EQUALS LENGTH(data)',
        '        RETURN',
        '    CREATE newData WITH newCapacity POSITIONS',
        '    SET min TO 0',
        '    IF LENGTH(data) < newCapacity',
        '        SET min TO LENGTH(data)',
        '    ELSE',
        '        SET min TO newCapacity',
        '    FOR i FROM 0 TO min - 1',
        '        SET newData[i] TO data[i]',
        '    SET data TO newData',
        '    SET count TO MIN(count, newCapacity)'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 12: 10, 13: 11, 15: 12, 16: 13 },
      value: 16,
      showValue: true
    },
    remove: {
      eyebrow: '02.2 · REMOÇÃO POR ÍNDICE',
      title: 'removeByIndex(index)',
      intro: 'Remoção por índice, com fechamento da lacuna no arranjo.',
      fullCode: [
        'public Integer removeByIndex(int index) {',
        '    if ((index < 0) || (index >= count))',
        '        throw new IndexOutOfBoundsException();',
        '    Integer removed = data[index];',
        '    for (int i = index; i < count - 1; i++) {',
        '        data[i] = data[i + 1];',
        '    }',
        '    data[count - 1] = null;',
        '    count--;',
        '    return removed;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION removeByIndex(index)',
        '    IF index < 0 OR index >= count',
        '        RAISE INDEX ERROR',
        '    SET removed TO data[index]',
        '    FOR i FROM index TO count - 2',
        '        SET data[i] TO data[i + 1]',
        '    SET data[count - 1] TO null',
        '    DECREMENT count',
        '    RETURN removed'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 8: 7, 9: 8, 10: 9 },
      index: 2,
      showIndex: true
    },
    removeValue: {
      eyebrow: '02.3 · REMOÇÃO POR VALOR',
      title: 'remove(element)',
      intro: 'Busca e remoção da primeira ocorrência de um valor.',
      fullCode: [
        'public boolean remove(Integer element) {',
        '    for (int i = 0; i < count; i++) {',
        '        if (element.equals(data[i])) {',
        '            // also decrements count',
        '            removeByIndex(i);',
        '            return true;',
        '        }',
        '    }',
        '    return false;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION remove(element)',
        '    FOR i FROM 0 TO count - 1',
        '        IF data[i] EQUALS element',
        '            // also decrements count',
        '            CALL removeByIndex(i)',
        '            RETURN true',
        '    RETURN false'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 9: 7 },
      value: 5,
      showValue: true
    },
    search: {
      eyebrow: '02.1 · BUSCA LINEAR',
      title: 'indexOf(element)',
      intro: 'Busca linear pelo índice da primeira ocorrência de um valor.',
      fullCode: [
        'public int indexOf(Integer element) {',
        '    for (int i = 0; i < count; i++) {',
        '        if (data[i].equals(element)) {',
        '            return i;',
        '        }',
        '    }',
        '    return -1;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION indexOf(element)',
        '    FOR i FROM 0 TO count - 1',
        '        IF data[i] EQUALS element',
        '            RETURN i',
        '    RETURN -1'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 7: 5 },
      value: 13,
      showValue: true
    },
    reverse: {
      eyebrow: '03.1 · INVERSÃO',
      title: 'reverse()',
      intro: 'Inversão da lista por meio de trocas das extremidades ao centro.',
      fullCode: [
        'public void reverse() {',
        '    int left = 0;',
        '    int right = count - 1;',
        '    while (left < right) {',
        '        Integer temp = data[left];',
        '        data[left] = data[right];',
        '        data[right] = temp;',
        '        left++;',
        '        right--;',
        '    }',
        '}'
      ],
      pseudoCode: [
        'FUNCTION reverse()',
        '    SET left TO 0',
        '    SET right TO count - 1',
        '    WHILE left < right',
        '        SET temp TO data[left]',
        '        SET data[left] TO data[right]',
        '        SET data[right] TO temp',
        '        INCREMENT left',
        '        DECREMENT right'
      ]
    },
    ordered: {
      eyebrow: '03.2 · INSERÇÃO ORDENADA',
      title: 'addIncreasingOrder(element)',
      intro: 'Busca da posição de inserção com manutenção da ordem crescente.',
      fullCode: [
        'public void addIncreasingOrder(Integer element) {',
        '    int pos = 0;',
        '    while (pos < count && data[pos] < element) {',
        '        pos++;',
        '    }',
        '    add(pos, element);',
        '}'
      ],
      pseudoCode: [
        'FUNCTION addIncreasingOrder(element)',
        '    SET pos TO 0',
        '    WHILE pos < count AND data[pos] < element',
        '        INCREMENT pos',
        '    CALL add(pos, element)'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 6: 5 },
      value: 7,
      showValue: true
    },
    occurrences: {
      eyebrow: '03.3 · CONTAGEM',
      title: 'countOccurrences(element)',
      intro: 'Contagem de ocorrências por meio de uma varredura completa.',
      fullCode: [
        'public int countOccurrences(Integer element) {',
        '    int occurrences = 0;',
        '    for (int i = 0; i < count; i++) {',
        '        if (data[i].equals(element)) {',
        '            occurrences++;',
        '        }',
        '    }',
        '    return occurrences;',
        '}'
      ],
      pseudoCode: [
        'FUNCTION countOccurrences(element)',
        '    SET occurrences TO 0',
        '    FOR i FROM 0 TO count - 1',
        '        IF data[i] EQUALS element',
        '            INCREMENT occurrences',
        '    RETURN occurrences'
      ],
      pseudoLineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 8: 6 },
      value: 3,
      showValue: true
    },
    unique: {
      eyebrow: '03.4 · REMOÇÃO DE DUPLICATAS',
      title: 'unique()',
      intro: 'Remoção de duplicatas com preservação da primeira ocorrência.',
      fullCode: [
        'public void unique() {',
        '    for (int i = 0; i < count; i++) {',
        '        for (int j = i + 1; j < count; j++) {',
        '            if (data[i].equals(data[j])) {',
        '                // also decrements count',
        '                removeByIndex(j);',
        '                j--;',
        '            }',
        '        }',
        '    }',
        '}'
      ],
      pseudoCode: [
        'FUNCTION unique()',
        '    FOR i FROM 0 TO count - 1',
        '        FOR j FROM i + 1 TO count - 1',
        '            IF data[i] EQUALS data[j]',
        '                // includes count--',
        '                CALL removeByIndex(j)',
        '                DECREMENT j'
      ]
    }
  };

  const operation = document.body.dataset.operation;
  const config = configs[operation] || configs.append;
  const valueField = document.getElementById('valueField');
  const indexField = document.getElementById('indexField');
  const fullField = document.getElementById('fullField');
  const valueInput = document.getElementById('valueInput');
  const indexInput = document.getElementById('indexInput');
  const indexHint = document.getElementById('indexHint');
  const fullInput = document.getElementById('fullInput');
  const cells = document.getElementById('cells');
  const arrayWrap = cells.closest('.array-wrap');
  const movementLayer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  movementLayer.classList.add('array-movement');
  movementLayer.setAttribute('aria-hidden', 'true');
  arrayWrap.appendChild(movementLayer);
  const newCells = document.getElementById('newCells');
  const oldArrayRow = document.getElementById('oldArrayRow');
  const newArrayRow = document.getElementById('newArrayRow');
  const oldArrayLabel = document.getElementById('oldArrayLabel');
  const newArrayLabel = document.getElementById('newArrayLabel');
  const capacityTransfer = document.getElementById('capacityTransfer');
  const countOut = document.getElementById('count');
  const capacityOut = document.getElementById('capacity');
  const movesOut = document.getElementById('moves');
  const stepTitle = document.getElementById('stepTitle');
  const stepMessage = document.getElementById('stepMessage');
  const code = document.getElementById('code');
  const formula = code.closest('.formula');
  const codeLanguageKey = 'alest-code-language';
  let codeLanguage = 'pseudo';
  try {
    if (localStorage.getItem(codeLanguageKey) === 'java') codeLanguage = 'java';
  } catch {
    // O pseudocódigo continua sendo o padrão quando o armazenamento está indisponível.
  }
  const codeLanguageButtons = [];
  if (config.fullCode && config.pseudoCode) {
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
        try {
          localStorage.setItem(codeLanguageKey, language);
        } catch {
          // A alternância ainda funciona durante a página atual.
        }
        render();
      });
      codeLanguageButtons.push(button);
      codeSwitch.appendChild(button);
    }
    codeToolbar.append(codeToolbarLabel, codeSwitch);
    formula.insertAdjacentElement('beforebegin', codeToolbar);
  }
  const complexity = document.getElementById('complexity');
  const complexityNote = document.getElementById('complexityNote');
  const progress = document.getElementById('progress');
  const previous = document.getElementById('previous');
  const nextButton = document.getElementById('next');
  const statusBar = document.querySelector('.status-bar');
  const variableGroup = document.createElement('div');
  variableGroup.className = 'variable-panel';
  const variableHeading = document.createElement('h2');
  variableHeading.textContent = 'Variáveis';
  const variablesOut = document.createElement('div');
  variablesOut.className = 'variable-grid';
  variablesOut.id = 'variables';
  variableGroup.append(variableHeading, variablesOut);
  statusBar.insertAdjacentElement('beforebegin', variableGroup);
  countOut.parentElement.remove();
  capacityOut.parentElement.remove();
  let steps = [];
  let cursor = 0;

  document.getElementById('eyebrow').textContent = config.eyebrow;
  document.getElementById('title').textContent = config.title;
  document.getElementById('intro').textContent = config.intro;
  document.title = `${config.title} · ALEST I`;
  valueField.hidden = !config.showValue;
  indexField.hidden = !config.showIndex;
  if (fullField) fullField.hidden = !config.showFull;
  if (config.value !== undefined) valueInput.value = config.value;
  if (config.index !== undefined) indexInput.value = config.index;
  formula.classList.toggle('formula-full', Boolean(config.fullCode));
  if (config.fullCode) {
    formula.style.setProperty('--code-lines', Math.max(config.fullCode.length, config.pseudoCode?.length || 0));
  }

  function makeState(values = [3, 5, 8, 13, 19], capacity = 8) {
    return {
      data: values.concat(Array(Math.max(0, capacity - values.length)).fill(null)),
      count: values.length,
      capacity,
      moves: 0,
      reads: 0,
      result: null,
      read: null,
      compare: null,
      write: null,
      found: null,
      outerIndex: null,
      innerIndex: null,
      title: 'Estado inicial',
      message: 'Os elementos válidos ocupam posições contíguas entre 0 e count - 1.',
      code: 'Integer[] data;\nint count;',
      activeCodeLines: config.fullCode ? [1] : [],
      complexity: '—',
      complexityNote: 'Avance para executar a operação.'
    };
  }

  function clone(state) {
    return { ...state, data: state.data.slice() };
  }

  function addStep(list, current, patch) {
    const state = clone(current);
    state.read = null;
    state.compare = null;
    state.write = null;
    state.found = null;
    Object.assign(state, patch);
    list.push(state);
    return state;
  }

  function resizeIfFull(list, current) {
    let state = current;
    if (state.count === state.capacity) {
      const oldCapacity = state.capacity;
      state = addStep(list, state, {
        data: state.data.concat(Array(oldCapacity).fill(null)),
        capacity: oldCapacity * 2,
        moves: state.moves + oldCapacity,
        title: 'Dobrar a capacidade',
        message: `Um novo arranjo de tamanho ${oldCapacity * 2} recebe os ${oldCapacity} elementos existentes.`,
        code: 'setCapacity(data.length * 2);',
        activeCodeLines: operation === 'append' ? [3] : operation === 'insert' ? [5] : operation === 'ordered' ? [6] : [],
        complexity: 'O(n)',
        complexityNote: 'A cópia acontece somente quando o arranjo está cheio.'
      });
    }
    return state;
  }

  function buildAppend(value, full) {
    const initial = full
      ? makeState([3, 5, 8, 13, 19, 21, 34, 55], 8)
      : makeState();
    if (full) initial.message = 'O arranjo está cheio: count == data.length.';
    const list = [initial];
    let state = addStep(list, initial, {
      title: 'Verificar espaço disponível',
      message: initial.count === initial.capacity
        ? `count (${initial.count}) é igual à capacidade (${initial.capacity}); é preciso redimensionar.`
        : `count (${initial.count}) é menor que a capacidade (${initial.capacity}); há espaço disponível.`,
      code: 'if (count == data.length) {\n    setCapacity(data.length * 2);\n}',
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'A comparação é constante; redimensionar pode custar O(n).'
    });
    state = resizeIfFull(list, state);
    const data = state.data.slice();
    data[state.count] = value;
    state = addStep(list, state, {
      data,
      write: state.count,
      title: `Escrever ${value} em data[count]`,
      message: `Como count vale ${state.count}, o elemento é armazenado no índice ${state.count}.`,
      code: `data[count] = ${value};`,
      activeCodeLines: [4],
      complexity: 'O(1)',
      complexityNote: 'Acesso direto à primeira posição livre.'
    });
    addStep(list, state, {
      count: state.count + 1,
      title: 'Incrementar count',
      message: `A lista passa a conter ${state.count + 1} elementos.`,
      code: 'count++;',
      activeCodeLines: [5],
      complexity: full ? 'O(n) neste caso' : 'O(1) neste caso',
      complexityNote: 'Com duplicação de capacidade, add(element) possui custo amortizado O(1).'
    });
    return list;
  }

  function appendInsertion(list, current, index, value) {
    let state = resizeIfFull(list, current);
    for (let i = state.count; i > index; i--) {
      const data = state.data.slice();
      data[i] = data[i - 1];
      state = addStep(list, state, {
        data,
        read: i - 1,
        write: i,
        moves: state.moves + 1,
        title: `Deslocar índice ${i - 1} para ${i}`,
        message: 'Os deslocamentos começam no final para não sobrescrever valores necessários.',
        code: `data[${i}] = data[${i - 1}];`,
        activeCodeLines: operation === 'insert' ? [8] : operation === 'ordered' ? [6] : [],
        complexity: 'O(n)',
        complexityNote: 'No pior caso, todos os elementos são deslocados.'
      });
    }
    const data = state.data.slice();
    data[index] = value;
    state = addStep(list, state, {
      data,
      write: index,
      title: `Inserir ${value} no índice ${index}`,
      message: 'A posição aberta recebe o novo elemento.',
      code: `data[${index}] = ${value};`,
      activeCodeLines: operation === 'insert' ? [10] : operation === 'ordered' ? [6] : [],
      complexity: 'O(1)',
      complexityNote: 'Uma escrita direta.'
    });
    return addStep(list, state, {
      count: state.count + 1,
      title: 'Incrementar count',
      message: `A lista passa a conter ${state.count + 1} elementos.`,
      code: 'count++;',
      activeCodeLines: operation === 'insert' ? [11] : operation === 'ordered' ? [6] : [],
      complexity: 'O(n)',
      complexityNote: 'O custo total é dominado pelos deslocamentos.'
    });
  }

  function buildInsert(index, value, full) {
    const initial = full
      ? makeState([3, 5, 8, 13, 19, 21, 34, 55], 8)
      : makeState();
    if (full) initial.message = 'O arranjo está cheio: count == data.length.';
    const list = [initial];
    let state = addStep(list, initial, {
      title: 'Validar o índice',
      message: `${index} é válido quando 0 ≤ index ≤ count.`,
      code: 'if (index < 0 || index > count)\n    throw new IndexOutOfBoundsException();',
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'Somente comparações.'
    });
    state = addStep(list, state, {
      title: 'Verificar espaço disponível',
      message: state.count === state.capacity
        ? `count (${state.count}) é igual à capacidade (${state.capacity}); é preciso redimensionar.`
        : `count (${state.count}) é menor que a capacidade (${state.capacity}); há espaço disponível.`,
      code: 'if (count == data.length) {\n    setCapacity(data.length * 2);\n}',
      activeCodeLines: [4],
      complexity: 'O(1)',
      complexityNote: 'A comparação é constante; redimensionar pode custar O(n).'
    });
    appendInsertion(list, state, index, value);
    return list;
  }

  function buildCapacity(requestedCapacity) {
    const initial = makeState([3, 5, 8, 13, 19, 21, 34, 55], 8);
    initial.message = 'O arranjo inicial está cheio: count e data.length valem 8.';
    initial.oldData = initial.data.slice();
    initial.oldCount = initial.count;
    initial.newData = null;
    initial.newCapacity = requestedCapacity;
    initial.copyLimit = null;
    initial.copyIndex = null;
    initial.assigned = false;
    const list = [initial];

    if (requestedCapacity === initial.capacity) {
      addStep(list, initial, {
        title: 'Capacidade inalterada',
        message: `newCapacity e data.length valem ${initial.capacity}; o método termina sem criar outro arranjo.`,
        activeCodeLines: [2, 3],
        complexity: 'O(1)',
        complexityNote: 'Nenhuma alocação ou cópia é necessária.'
      });
      return list;
    }

    let state = addStep(list, initial, {
      title: 'Comparar as capacidades',
      message: `newCapacity (${requestedCapacity}) é diferente de data.length (${initial.capacity}); o redimensionamento continua.`,
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'A comparação evita uma cópia desnecessária.'
    });

    state = addStep(list, state, {
      newData: Array(requestedCapacity).fill(null),
      title: `Criar newData com capacidade ${requestedCapacity}`,
      message: 'O novo arranjo começa com todas as posições contendo null.',
      activeCodeLines: [5],
      complexity: 'O(n)',
      complexityNote: 'A alocação depende da nova capacidade.'
    });

    const copyLimit = Math.min(initial.capacity, requestedCapacity);
    state = addStep(list, state, {
      copyLimit,
      title: 'Calcular o limite da cópia',
      message: `min recebe ${copyLimit}, o menor valor entre ${initial.capacity} e ${requestedCapacity}.`,
      activeCodeLines: requestedCapacity > initial.capacity ? [6, 7, 8] : [6, 9, 10],
      complexity: 'O(1)',
      complexityNote: 'O limite impede acessos fora de qualquer um dos arranjos.'
    });

    for (let i = 0; i < copyLimit; i++) {
      const copiedData = state.newData.slice();
      copiedData[i] = state.oldData[i];
      state = addStep(list, state, {
        newData: copiedData,
        read: i,
        write: i,
        copyIndex: i,
        moves: state.moves + 1,
        title: `Copiar data[${i}] para newData[${i}]`,
        message: state.oldData[i] === null
          ? `A posição ${i} também é copiada; seu valor atual é null.`
          : `O valor ${state.oldData[i]} é copiado para a mesma posição no novo arranjo.`,
        activeCodeLines: [12, 13],
        complexity: 'O(n)',
        complexityNote: `Cópia ${i + 1} de ${copyLimit}.`
      });
    }

    state = addStep(list, state, {
      data: state.newData.slice(),
      capacity: requestedCapacity,
      assigned: true,
      copyIndex: null,
      title: 'Substituir a referência data',
      message: requestedCapacity < state.count
        ? 'data passa a apontar para newData; na próxima etapa, count será ajustado à nova capacidade.'
        : 'data passa a apontar para newData; o arranjo antigo pode ser descartado.',
      activeCodeLines: [15],
      complexity: 'O(n)',
      complexityNote: `O redimensionamento realizou ${copyLimit} cópias.`
    });
    const adjustedCount = Math.min(state.count, requestedCapacity);
    addStep(list, state, {
      count: adjustedCount,
      title: 'Ajustar count à nova capacidade',
      message: adjustedCount < state.count
        ? `count diminui de ${state.count} para ${adjustedCount}, pois os elementos excedentes foram descartados.`
        : `count permanece ${state.count}, pois todos os elementos válidos cabem no novo arranjo.`,
      activeCodeLines: [16],
      complexity: 'O(1)',
      complexityNote: 'O ajuste é constante; o custo total de setCapacity continua O(n).'
    });
    return list;
  }

  function buildRemove(index) {
    const initial = makeState();
    const list = [initial];
    let state = addStep(list, initial, {
      title: 'Validar o índice',
      message: `${index} é válido quando 0 ≤ index < count.`,
      code: 'if (index < 0 || index >= count)\n    throw new IndexOutOfBoundsException();',
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'Somente comparações.'
    });
    state = addStep(list, state, {
      read: index,
      result: initial.data[index],
      title: `Guardar data[${index}]`,
      message: `O valor ${initial.data[index]} será retornado depois da remoção.`,
      code: `Integer removed = data[${index}];`,
      activeCodeLines: [4],
      complexity: 'O(1)',
      complexityNote: 'Acesso direto pelo índice.'
    });
    for (let i = index; i < state.count - 1; i++) {
      const data = state.data.slice();
      data[i] = data[i + 1];
      state = addStep(list, state, {
        data,
        read: i + 1,
        write: i,
        moves: state.moves + 1,
        title: `Deslocar índice ${i + 1} para ${i}`,
        message: 'Os elementos à direita fecham a lacuna.',
        code: `data[${i}] = data[${i + 1}];`,
        activeCodeLines: [5, 6],
        complexity: 'O(n)',
        complexityNote: 'No pior caso, quase todos os elementos são deslocados.'
      });
    }
    const data = state.data.slice();
    data[state.count - 1] = null;
    state = addStep(list, state, {
      data,
      write: state.count - 1,
      title: 'Limpar a última posição usada',
      message: 'A referência duplicada é removida do arranjo.',
      code: 'data[count - 1] = null;',
      activeCodeLines: [8],
      complexity: 'O(1)',
      complexityNote: 'Uma escrita.'
    });
    state = addStep(list, state, {
      count: state.count - 1,
      title: 'Decrementar count',
      message: `A lista passa a conter ${state.count - 1} elementos.`,
      code: 'count--;',
      activeCodeLines: [9],
      complexity: 'O(n)',
      complexityNote: 'O custo total é dominado pelos deslocamentos.'
    });
    addStep(list, state, {
      title: `Retornar ${state.result}`,
      message: 'O valor guardado antes dos deslocamentos é devolvido ao chamador.',
        code: 'return removed;',
      activeCodeLines: [10],
      complexity: 'O(1)',
      complexityNote: 'O retorno é constante; a operação completa permanece O(n).'
    });
    return list;
  }

  function buildRemoveValue(value) {
    const initial = makeState([3, 5, 8, 13, 5], 8);
    const list = [initial];
    let state = initial;
    for (let i = 0; i < state.count; i++) {
      const match = state.data[i] === value;
      state = addStep(list, state, {
        read: i,
        found: match ? i : null,
        matchIndex: match ? i : null,
        reads: state.reads + 1,
        title: `Comparar data[${i}] com ${value}`,
        message: match
          ? `A primeira ocorrência foi encontrada no índice ${i}.`
          : `${state.data[i]} é diferente de ${value}; continue procurando.`,
        activeCodeLines: [2, 3],
        complexity: 'O(n)',
        complexityNote: 'A busca pode examinar toda a lista.'
      });
      if (!match) continue;

      for (let j = i; j < state.count - 1; j++) {
        const shiftedData = state.data.slice();
        shiftedData[j] = shiftedData[j + 1];
        state = addStep(list, state, {
          data: shiftedData,
          read: j + 1,
          write: j,
          innerIndex: j,
          moves: state.moves + 1,
          title: `Deslocar índice ${j + 1} para ${j}`,
          message: 'Os elementos seguintes fecham a lacuna deixada pela remoção.',
          activeCodeLines: [4, 5],
          complexity: 'O(n)',
          complexityNote: 'No pior caso, quase todos os elementos são deslocados.'
        });
      }

      const clearedData = state.data.slice();
      clearedData[state.count - 1] = null;
      state = addStep(list, state, {
        data: clearedData,
        write: state.count - 1,
        title: 'Limpar a última posição usada',
        message: 'A referência duplicada é substituída por null.',
        activeCodeLines: [4, 5],
        complexity: 'O(1)',
        complexityNote: 'Uma escrita direta.'
      });
      state = addStep(list, state, {
        count: state.count - 1,
        title: 'Decrementar count',
        message: `A lista passa a conter ${state.count - 1} elementos.`,
        activeCodeLines: [4, 5],
        complexity: 'O(1)',
        complexityNote: 'O custo total continua dominado pela busca e pelos deslocamentos.'
      });
      addStep(list, state, {
        result: true,
        title: 'Retornar true',
        message: 'A primeira ocorrência foi removida com sucesso.',
        activeCodeLines: [6],
        complexity: 'O(n)',
        complexityNote: 'Busca e deslocamento resultam em complexidade linear.'
      });
      return list;
    }

    addStep(list, state, {
      result: false,
      title: 'Retornar false',
      message: `${value} não foi encontrado; a lista permanece inalterada.`,
      activeCodeLines: [9],
      complexity: 'O(n)',
      complexityNote: `${state.reads} comparações foram realizadas.`
    });
    return list;
  }

  function buildSearch(value) {
    const initial = makeState();
    const list = [initial];
    let state = initial;
    let found = false;
    for (let i = 0; i < state.count; i++) {
      const match = state.data[i] === value;
      state = addStep(list, state, {
        read: i,
        found: match ? i : null,
        reads: state.reads + 1,
        title: `Comparar data[${i}] com ${value}`,
        message: match ? `Primeira ocorrência encontrada no índice ${i}.` : `${state.data[i]} é diferente de ${value}.`,
        code: `if (data[${i}].equals(${value})) return ${i};`,
        activeCodeLines: match ? [3, 4] : [2, 3],
        complexity: 'O(n)',
        complexityNote: 'A busca pode examinar todos os elementos.'
      });
      if (match) {
        found = true;
        break;
      }
    }
    if (!found) {
      addStep(list, state, {
        title: 'Elemento ausente',
        message: `${value} não ocorre na lista.`,
        code: 'return -1;',
        activeCodeLines: [7],
        complexity: 'O(n)',
        complexityNote: `${state.reads} comparações realizadas.`
      });
    }
    return list;
  }

  function buildReverse() {
    const initial = makeState();
    const list = [initial];
    let left = 0;
    let right = initial.count - 1;
    let state = addStep(list, initial, {
      read: left,
      write: right,
      movement: false,
      title: 'Inicializar os índices',
      message: `left começa em ${left} e right em ${right}.`,
      activeCodeLines: [2, 3],
      complexity: 'O(1)',
      complexityNote: 'As duas atribuições são constantes.'
    });
    while (left < right) {
      const data = state.data.slice();
      [data[left], data[right]] = [data[right], data[left]];
      state = addStep(list, state, {
        data,
        read: left,
        write: right,
        movement: true,
        moves: state.moves + 2,
        title: `Trocar índices ${left} e ${right}`,
        message: 'Os dois índices avançam das extremidades em direção ao centro.',
        code: `temp = data[${left}];\ndata[${left}] = data[${right}];\ndata[${right}] = temp;`,
        activeCodeLines: [4, 5, 6, 7, 8, 9],
        complexity: 'O(n)',
        complexityNote: 'São realizadas aproximadamente n/2 trocas.'
      });
      left++;
      right--;
    }
    addStep(list, state, {
      read: left,
      write: right,
      movement: false,
      title: 'Lista invertida',
      message: 'Os índices se encontraram; não restam pares para trocar.',
      code: 'while (left < right) { ... }',
      activeCodeLines: [4],
      complexity: 'O(n)',
      complexityNote: 'Cada elemento participa de no máximo uma troca.'
    });
    return list;
  }

  function buildOrdered(value) {
    const initial = makeState();
    const list = [initial];
    let position = 0;
    let state = addStep(list, initial, {
      read: position,
      title: 'Inicializar pos',
      message: 'A busca pela posição de inserção começa no índice 0.',
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'Uma atribuição constante.'
    });
    while (position < state.count && state.data[position] < value) {
      state = addStep(list, state, {
        read: position,
        reads: state.reads + 1,
        title: `Testar posição ${position}`,
        message: `${state.data[position]} < ${value}; avance para a direita.`,
        code: `data[${position}] < ${value}`,
        activeCodeLines: [3, 4],
        complexity: 'O(n)',
        complexityNote: 'Busca linear pela posição de inserção.'
      });
      position++;
    }
    state = addStep(list, state, {
      found: position < state.count ? position : null,
      title: `Inserir na posição ${position}`,
      message: position < state.count ? `${state.data[position]} não é menor que ${value}.` : 'O novo elemento será colocado no final.',
      code: `add(${position}, ${value});`,
      activeCodeLines: [6],
      complexity: 'O(n)',
      complexityNote: 'A operação combina busca e inserção.'
    });
    appendInsertion(list, state, position, value);
    return list;
  }

  function buildOccurrences(value) {
    const initial = makeState([3, 5, 3, 13, 3], 8);
    const list = [initial];
    let total = 0;
    let state = addStep(list, initial, {
      result: total,
      title: 'Inicializar occurrences',
      message: 'O contador de ocorrências começa em 0.',
      activeCodeLines: [2],
      complexity: 'O(1)',
      complexityNote: 'Uma atribuição constante.'
    });
    for (let i = 0; i < state.count; i++) {
      const currentValue = state.data[i];
      const match = currentValue === value;
      if (match) total++;
      state = addStep(list, state, {
        read: i,
        found: match ? i : null,
        reads: state.reads + 1,
        result: total,
        title: `Examinar índice ${i}`,
        message: match ? `${value} encontrado: contador = ${total}.` : `${currentValue} é diferente de ${value}; contador permanece ${total}.`,
        code: match ? 'occurrences++;' : `data[${i}] != ${value}`,
        activeCodeLines: match ? [3, 4, 5] : [3, 4],
        complexity: 'O(n)',
        complexityNote: 'Todos os elementos precisam ser examinados.'
      });
    }
    addStep(list, state, {
      title: 'Contagem concluída',
      message: `${value} ocorre ${total} vez(es).`,
      code: `return ${total};`,
      activeCodeLines: [8],
      complexity: 'O(n)',
      complexityNote: `${state.count} comparações realizadas.`
    });
    return list;
  }

  function buildUnique() {
    const initial = makeState([3, 5, 3, 8, 5, 3], 8);
    const list = [initial];
    let state = initial;
    let i = 0;

    while (i < state.count) {
      let j = i + 1;
      while (j < state.count) {
        const duplicate = state.data[i] === state.data[j];
        state = addStep(list, state, {
          read: i,
          compare: j,
          found: duplicate ? j : null,
          outerIndex: i,
          innerIndex: j,
          result: null,
          reads: state.reads + 1,
          title: `Comparar índices ${i} e ${j}`,
          message: duplicate
            ? `${state.data[j]} repete o valor de data[${i}].`
            : `${state.data[j]} é diferente de data[${i}].`,
          activeCodeLines: [2, 3, 4],
          complexity: 'O(n²)',
          complexityNote: 'Cada elemento é comparado com as posições seguintes.'
        });

        if (!duplicate) {
          j++;
          continue;
        }

        state = addStep(list, state, {
          read: i,
          compare: j,
          found: j,
          outerIndex: i,
          innerIndex: j,
          result: state.data[j],
          title: `Chamar removeByIndex(${j})`,
          message: `A ocorrência duplicada no índice ${j} será removida.`,
          activeCodeLines: [5, 6],
          complexity: 'O(n)',
          complexityNote: 'A remoção pode deslocar os elementos seguintes.'
        });

        for (let k = j; k < state.count - 1; k++) {
          const shiftedData = state.data.slice();
          shiftedData[k] = shiftedData[k + 1];
          state = addStep(list, state, {
            data: shiftedData,
            read: k + 1,
            write: k,
            outerIndex: i,
            innerIndex: j,
            moves: state.moves + 1,
            title: `Deslocar índice ${k + 1} para ${k}`,
            message: `removeByIndex(${j}) fecha a lacuna no arranjo.`,
            activeCodeLines: [5, 6],
            complexity: 'O(n)',
            complexityNote: 'Este deslocamento pertence à chamada de removeByIndex.'
          });
        }

        const clearedData = state.data.slice();
        clearedData[state.count - 1] = null;
        state = addStep(list, state, {
          data: clearedData,
          write: state.count - 1,
          outerIndex: i,
          innerIndex: j,
          title: 'Limpar a posição duplicada',
          message: 'A última referência usada é substituída por null.',
          activeCodeLines: [5, 6],
          complexity: 'O(1)',
          complexityNote: 'Uma escrita direta dentro de removeByIndex.'
        });
        state = addStep(list, state, {
          count: state.count - 1,
          outerIndex: i,
          innerIndex: j,
          title: 'Atualizar count',
          message: `Dentro de removeByIndex(${j}), count-- reduz a lista para ${state.count - 1} elementos.`,
          activeCodeLines: [5, 6],
          complexity: 'O(1)',
          complexityNote: 'Atualização constante dentro de removeByIndex.'
        });
        state = addStep(list, state, {
          read: i,
          compare: j - 1,
          outerIndex: i,
          innerIndex: j - 1,
          title: 'Decrementar j',
          message: `j volta de ${j} para ${j - 1}; o incremento do for fará a próxima comparação novamente no índice ${j}.`,
          activeCodeLines: [7],
          complexity: 'O(1)',
          complexityNote: 'Esse ajuste impede que um elemento deslocado seja ignorado.'
        });
      }
      i++;
    }

    addStep(list, state, {
      outerIndex: i,
      innerIndex: null,
      result: null,
      title: 'Lista sem duplicatas',
      message: 'Todas as comparações terminaram; somente a primeira ocorrência de cada valor permanece.',
      activeCodeLines: [2],
      complexity: 'O(n²)',
      complexityNote: `${state.reads} comparações e ${state.moves} deslocamentos foram realizados.`
    });
    return list;
  }

  function prepare() {
    let value = Number.isFinite(Number(valueInput.value)) ? Number(valueInput.value) : 0;
    if (operation === 'capacity') {
      value = Math.max(4, Math.min(16, Math.trunc(value)));
      valueInput.min = '4';
      valueInput.max = '16';
      valueInput.value = value;
    }
    const isFull = Boolean(fullInput?.checked);
    const maximumIndex = operation === 'insert' ? (isFull ? 8 : 5) : 4;
    let index = Number.isFinite(Number(indexInput.value)) ? Math.trunc(Number(indexInput.value)) : 0;
    index = Math.max(0, Math.min(maximumIndex, index));
    indexInput.min = '0';
    indexInput.max = String(maximumIndex);
    if (indexHint) indexHint.textContent = `(permitidos: 0 a ${maximumIndex})`;
    indexInput.value = index;
    if (operation === 'append') steps = buildAppend(value, isFull);
    if (operation === 'insert') steps = buildInsert(index, value, isFull);
    if (operation === 'capacity') steps = buildCapacity(value);
    if (operation === 'remove') steps = buildRemove(index);
    if (operation === 'removeValue') steps = buildRemoveValue(value);
    if (operation === 'search') steps = buildSearch(value);
    if (operation === 'reverse') steps = buildReverse();
    if (operation === 'ordered') steps = buildOrdered(value);
    if (operation === 'occurrences') steps = buildOccurrences(value);
    if (operation === 'unique') steps = buildUnique();
    cursor = 0;
    render();
  }

  function variableState(state) {
    const value = Number.isFinite(Number(valueInput.value)) ? Number(valueInput.value) : 0;
    const index = Number.isFinite(Number(indexInput.value)) ? Math.trunc(Number(indexInput.value)) : 0;
    if (operation === 'capacity') {
      return [
        ['newCapacity', state.newCapacity],
        ['data.length', state.capacity],
        ['newData.length', state.newData?.length ?? '—'],
        ['min', state.copyLimit ?? '—'],
        ['i', state.copyIndex ?? '—'],
        ['count', state.count]
      ];
    }
    if (operation === 'append') {
      return [
        ['element', value],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'insert') {
      const shifting = state.read !== null && state.write !== null;
      return [
        ['index', index],
        ['element', value],
        ['i', shifting ? state.write : '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'remove') {
      const shifting = state.read !== null && state.write !== null;
      return [
        ['index', index],
        ['i', shifting ? state.write : '—'],
        ['removed', state.result ?? '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'removeValue') {
      const shifting = state.read !== null && state.write !== null;
      return [
        ['element', value],
        ['i', state.matchIndex ?? state.read ?? '—'],
        ['removeByIndex.i', shifting ? state.write : '—'],
        ['result', state.result ?? '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'search') {
      return [
        ['element', value],
        ['i', state.read ?? '—'],
        ['result', state.found ?? (cursor === steps.length - 1 ? -1 : '—')],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'reverse') {
      return [
        ['left', state.read ?? '—'],
        ['right', state.write ?? '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'ordered') {
      const shifting = state.read !== null && state.write !== null;
      return [
        ['element', value],
        ['pos', shifting ? '—' : (state.found ?? state.read ?? '—')],
        ['i', shifting ? state.write : '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    if (operation === 'unique') {
      return [
        ['i', state.outerIndex ?? '—'],
        ['j', state.innerIndex ?? '—'],
        ['removed', state.result ?? '—'],
        ['count', state.count],
        ['data.length', state.capacity]
      ];
    }
    return [
      ['element', value],
      ['i', state.read ?? '—'],
      ['occurrences', state.result ?? 0],
      ['count', state.count],
      ['data.length', state.capacity]
    ];
  }

  function pointerState(state) {
    const pointers = [];
    if (operation === 'append') {
      if (state.write !== null) pointers.push({ index: state.write, label: 'count', kind: 'write' });
      return pointers;
    }
    if (operation === 'removeValue') {
      if (state.read !== null && state.write !== null) {
        pointers.push({ index: state.write, label: 'i', kind: 'write' });
        pointers.push({ index: state.read, label: 'i + 1', kind: 'read' });
      } else if (state.read !== null) {
        pointers.push({ index: state.read, label: 'i', kind: state.found !== null ? 'found' : 'read' });
      }
      return pointers;
    }
    if (operation === 'insert') {
      if (state.read !== null && state.write !== null) {
        pointers.push({ index: state.write, label: 'i', kind: 'write' });
        pointers.push({ index: state.read, label: 'i - 1', kind: 'read' });
      } else if (state.write !== null) {
        pointers.push({ index: state.write, label: 'index', kind: 'write' });
      }
      return pointers;
    }
    if (operation === 'remove') {
      if (state.read !== null && state.write !== null) {
        pointers.push({ index: state.write, label: 'i', kind: 'write' });
        pointers.push({ index: state.read, label: 'i + 1', kind: 'read' });
      } else if (state.read !== null) {
        pointers.push({ index: state.read, label: 'index', kind: 'read' });
      }
      return pointers;
    }
    if (operation === 'search' || operation === 'occurrences') {
      if (state.read !== null) pointers.push({ index: state.read, label: 'i', kind: state.found !== null ? 'found' : 'read' });
      return pointers;
    }
    if (operation === 'reverse') {
      if (state.read !== null) pointers.push({ index: state.read, label: 'left', kind: 'read' });
      if (state.write !== null) pointers.push({ index: state.write, label: 'right', kind: 'write' });
      return pointers;
    }
    if (operation === 'ordered') {
      if (state.read !== null && state.write !== null) {
        pointers.push({ index: state.write, label: 'i', kind: 'write' });
        pointers.push({ index: state.read, label: 'i - 1', kind: 'read' });
      } else if (state.found !== null) {
        pointers.push({ index: state.found, label: 'pos', kind: 'found' });
      } else if (state.read !== null) {
        pointers.push({ index: state.read, label: 'pos', kind: 'read' });
      } else if (state.write !== null) {
        pointers.push({ index: state.write, label: 'pos', kind: 'write' });
      }
    }
    if (operation === 'unique') {
      if (state.read !== null && state.write !== null) {
        pointers.push({ index: state.write, label: 'k', kind: 'write' });
        pointers.push({ index: state.read, label: 'k + 1', kind: 'read' });
      } else {
        if (state.read !== null) pointers.push({ index: state.read, label: 'i', kind: 'read' });
        if (state.compare !== null) {
          pointers.push({ index: state.compare, label: 'j', kind: state.found !== null ? 'found' : 'read' });
        }
      }
    }
    return pointers;
  }

  function renderMovement(state) {
    movementLayer.replaceChildren();
    if (state.read === null || state.write === null) return;
    if (operation === 'reverse' && !state.movement) return;

    let sourceCell;
    let targetCell;
    if (operation === 'insert' || operation === 'ordered') {
      sourceCell = cells.children[state.read];
      targetCell = cells.children[state.write];
    } else if (operation === 'remove' || operation === 'removeValue' || operation === 'unique') {
      sourceCell = cells.children[state.read];
      targetCell = cells.children[state.write];
    } else if (operation === 'capacity') {
      sourceCell = cells.children[state.read];
      targetCell = newCells?.children[state.write];
    } else if (operation === 'reverse') {
      sourceCell = cells.children[state.read];
      targetCell = cells.children[state.write];
    } else {
      return;
    }
    if (!sourceCell || !targetCell) return;

    const wrapBounds = arrayWrap.getBoundingClientRect();
    const sourceBounds = sourceCell.getBoundingClientRect();
    const targetBounds = targetCell.getBoundingClientRect();
    const capacityCopy = operation === 'capacity';
    const differentRows = Math.abs(sourceBounds.top - targetBounds.top) > 10;
    const sourceCenterX = sourceBounds.left - wrapBounds.left + sourceBounds.width / 2;
    const targetCenterX = targetBounds.left - wrapBounds.left + targetBounds.width / 2;
    const curveDirection = sourceCenterX < wrapBounds.width / 2 ? 1 : -1;
    const startX = sourceCenterX + (capacityCopy ? sourceBounds.width * .32 * curveDirection : 0);
    const endX = targetCenterX + (capacityCopy ? targetBounds.width * .32 * curveDirection : 0);
    const startY = differentRows
      ? sourceBounds.bottom - wrapBounds.top - 5
      : sourceBounds.top - wrapBounds.top + 5;
    const endY = targetBounds.top - wrapBounds.top + 5;
    const curveY = differentRows
      ? (startY + endY) / 2
      : Math.max(12, Math.min(startY, endY) - 38);
    const namespace = 'http://www.w3.org/2000/svg';

    movementLayer.setAttribute('viewBox', `0 0 ${arrayWrap.clientWidth} ${arrayWrap.clientHeight}`);

    const definitions = document.createElementNS(namespace, 'defs');
    const marker = document.createElementNS(namespace, 'marker');
    marker.id = 'movement-arrowhead';
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '8');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '7');
    marker.setAttribute('markerHeight', '7');
    marker.setAttribute('orient', 'auto-start-reverse');
    const arrowhead = document.createElementNS(namespace, 'path');
    arrowhead.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
    marker.appendChild(arrowhead);
    definitions.appendChild(marker);

    const origin = document.createElementNS(namespace, 'circle');
    origin.classList.add('movement-origin');
    origin.setAttribute('cx', startX);
    origin.setAttribute('cy', startY);
    origin.setAttribute('r', '4');

    const arrow = document.createElementNS(namespace, 'path');
    arrow.classList.add('movement-arrow');
    const curveOffset = capacityCopy ? 24 * curveDirection : 0;
    arrow.setAttribute('d', `M ${startX} ${startY} C ${startX + curveOffset} ${curveY}, ${endX + curveOffset} ${curveY}, ${endX} ${endY}`);
    arrow.setAttribute('marker-end', 'url(#movement-arrowhead)');
    if (operation === 'reverse') arrow.setAttribute('marker-start', 'url(#movement-arrowhead)');

    movementLayer.append(definitions);
    if (operation !== 'reverse') movementLayer.append(origin);
    movementLayer.append(arrow);
  }

  function renderCapacityRow(container, values, count, activeIndex, activeKind) {
    const slots = values.length;
    container.style.gridTemplateColumns = `repeat(${Math.min(8, slots)}, minmax(42px, 1fr))`;
    container.classList.toggle('wrapped', slots > 8);
    container.replaceChildren();
    for (let i = 0; i < slots; i++) {
      const value = values[i];
      const shown = value === null || value === undefined ? '∅' : String(value);
      const cell = document.createElement('div');
      cell.className = 'array-cell';
      if (i < count && value !== null && value !== undefined) cell.classList.add('used');
      if (i === activeIndex && activeKind) cell.classList.add(activeKind);
      cell.setAttribute('aria-label', `Índice ${i}: ${shown}`);

      const indexLabel = document.createElement('span');
      indexLabel.className = 'cell-index';
      indexLabel.textContent = i;
      const valueLabel = document.createElement('span');
      valueLabel.className = shown === '∅' ? 'cell-value cell-empty' : 'cell-value';
      valueLabel.textContent = shown;
      const pointers = document.createElement('span');
      pointers.className = 'cell-pointers';
      if (i === activeIndex && activeKind) {
        const pointer = document.createElement('span');
        pointer.className = `cell-pointer ${activeKind}`;
        pointer.textContent = 'i';
        pointers.appendChild(pointer);
      }
      cell.append(indexLabel, valueLabel, pointers);
      container.appendChild(cell);
    }
    container.setAttribute('aria-label', `Arranjo com capacidade ${slots}: ${values.map(value => value ?? '∅').join(', ')}`);
  }

  function renderCapacityArrays(state) {
    const source = state.oldData || state.data;
    renderCapacityRow(cells, source, state.oldCount, state.read, 'read');
    oldArrayLabel.textContent = `data · capacidade ${source.length}`;
    oldArrayRow.classList.toggle('retired', state.assigned);

    const hasNewArray = Array.isArray(state.newData);
    newArrayRow.hidden = !hasNewArray;
    capacityTransfer.hidden = !hasNewArray;
    if (!hasNewArray) {
      newCells.replaceChildren();
      return;
    }

    renderCapacityRow(newCells, state.newData, state.count, state.write, 'write');
    newArrayLabel.textContent = state.assigned
      ? `data ← newData · capacidade ${state.newData.length}`
      : `newData · capacidade ${state.newData.length}`;
    newArrayRow.classList.toggle('assigned', state.assigned);
    capacityTransfer.textContent = state.assigned
      ? 'data = newData'
      : state.read !== null ? '' : 'copiar ↓';
  }

  function render() {
    const state = steps[cursor];
    if (operation === 'capacity') {
      renderCapacityArrays(state);
    } else {
      const slots = Math.max(8, state.capacity);
      const pointers = pointerState(state);
      cells.style.gridTemplateColumns = `repeat(${Math.min(8, slots)}, minmax(42px, 1fr))`;
      cells.classList.toggle('wrapped', slots > 8);
      cells.replaceChildren();
      for (let i = 0; i < slots; i++) {
        const value = state.data[i];
        const shown = value === null || value === undefined ? '∅' : String(value);
        const cell = document.createElement('div');
        cell.className = 'array-cell';
        const temporarilyOccupied = (operation === 'insert' || operation === 'ordered')
          && i === state.count
          && value !== null
          && value !== undefined;
        if (i < state.count || temporarilyOccupied) cell.classList.add('used');
        if (i === state.found) cell.classList.add('found');
        else if (i === state.write) cell.classList.add('write');
        else if (i === state.read || i === state.compare) cell.classList.add('read');
        cell.setAttribute('aria-label', `Índice ${i}: ${shown}`);
        const indexLabel = document.createElement('span');
        indexLabel.className = 'cell-index';
        indexLabel.textContent = i;
        const valueLabel = document.createElement('span');
        valueLabel.className = shown === '∅' ? 'cell-value cell-empty' : 'cell-value';
        valueLabel.textContent = shown;
        const cellPointers = document.createElement('span');
        cellPointers.className = 'cell-pointers';
        const pointersHere = pointers.filter(pointer => pointer.index === i);
        for (const pointer of pointersHere) {
          const marker = document.createElement('span');
          marker.className = `cell-pointer ${pointer.kind}`;
          marker.textContent = pointer.label;
          cellPointers.appendChild(marker);
        }
        cell.append(indexLabel, valueLabel, cellPointers);
        cells.appendChild(cell);
      }
    }
    renderMovement(state);
    if (operation !== 'capacity') {
      cells.setAttribute('aria-label', `Lista com count ${state.count} e capacidade ${state.capacity}: ${state.data.slice(0, state.count).join(', ')}`);
    }
    countOut.textContent = state.count;
    capacityOut.textContent = state.capacity;
    movesOut.textContent = state.moves;
    stepTitle.textContent = state.title;
    stepMessage.textContent = state.message;
    if (config.fullCode) {
      const displayedCode = codeLanguage === 'pseudo' && config.pseudoCode
        ? config.pseudoCode
        : config.fullCode;
      const activeDisplayedLines = codeLanguage === 'pseudo' && config.pseudoLineMap
        ? state.activeCodeLines?.map(line => config.pseudoLineMap[line]).filter(Boolean) || []
        : state.activeCodeLines || [];
      code.replaceChildren();
      for (const [index, sourceLine] of displayedCode.entries()) {
        const line = document.createElement('span');
        line.className = 'code-line';
        if (activeDisplayedLines.includes(index + 1)) {
          line.classList.add('active');
          line.setAttribute('aria-current', 'step');
        }
        line.textContent = sourceLine || '\u00a0';
        code.appendChild(line);
      }
    } else {
      code.textContent = state.code;
    }
    for (const button of codeLanguageButtons) {
      const selected = button.dataset.codeLanguage === codeLanguage;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    complexity.textContent = state.complexity;
    complexityNote.textContent = state.complexityNote;
    variablesOut.replaceChildren();
    for (const [name, value] of variableState(state)) {
      const item = document.createElement('div');
      item.className = 'variable-item';
      const nameOut = document.createElement('span');
      nameOut.className = 'variable-name';
      nameOut.textContent = name;
      const valueOut = document.createElement('strong');
      valueOut.className = 'variable-value';
      valueOut.textContent = value;
      item.append(nameOut, valueOut);
      variablesOut.appendChild(item);
    }
    progress.textContent = `Etapa ${cursor + 1} de ${steps.length}`;
    previous.disabled = cursor === 0;
    nextButton.disabled = cursor === steps.length - 1;
  }

  document.getElementById('prepare').addEventListener('click', prepare);
  valueInput.addEventListener('change', prepare);
  indexInput.addEventListener('change', prepare);
  previous.addEventListener('click', () => {
    if (cursor > 0) {
      cursor--;
      render();
    }
  });
  nextButton.addEventListener('click', () => {
    if (cursor < steps.length - 1) {
      cursor++;
      render();
    }
  });
  window.addEventListener('resize', () => renderMovement(steps[cursor]));
  fullInput?.addEventListener('change', prepare);
  prepare();
})();
