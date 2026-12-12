----------------------------------------------------------------------------
Este é o arquivo README do projeto. Você deve descrever aqui o seu projeto.
Informe ao usuário (alguém que não sabe nada sobre este projeto!) tudo que
ele/ela precisa saber. Os comentários devem incluir, pelo menos:
------------------------------------------------------------------------


TÍTULO DO PROJETO: BrincandoComIdade
OBJETIVO DO PROJETO: Oferecer, ao usuário, múltiplas funções que fornecem informações com base em sua idade.
DESCRIÇÃO DO PROGRAMA: O projeto oferece um total de 6 funções ao usuário, sendo que cada uma delas utiliza a idade dele como base para expressar informações 
interessantes sobre ele. Possui um sistema de menu que sempre reaparece após o fim e uso de cada funcionalidade e contém a opção 6, que encerra o programa e avisa
o usuário antes de encerrar.
VERSÃO ou DATA: v2.0 | 07/04/2026
COMO INICIAR O PROJETO: Clique com o botão direito sobre a classe principal (BrincandoComIdade), selecione a opção void main(String[] args) e Clique em OK na 
janela de chamada de método.
AUTORES:  Pedro Molinaro Reis Sant'Anna (Matrícula: 26106985), Vicente Schmidt Rodrigues (Matrícula: 26107097) e Artur Eduardo Pielewski Silva (Matrícula: 26106336)
INSTRUÇÕES PARA O USUÁRIO: Após iniciar o programa, escolha uma das 6 opções exibidas no menu e pressione enter para explorá-la. Quando quiser sair do programa 
e estiver no menu, escolha a opção 6.

*v1.0 (Feita por Pedro)
-idade em anos implementada, porém faltou idade em meses e dias
-funcionalidade do zodíaco implementada
-funcionalidade do contador de batimentos cardíacos implementada
-funcionalidade de dias vividos implementada
-funcionalidade de "o que os gênios faziam na sua idade?" implementada
-dificuldades: Englobar todas as possibilidades de meses e dias para cada signo do zodíaco. Exigiu certa pesquisa (site https://www.westwing.com.br/guiar/signos/ 
consultado) e raciocínio, porém resultou em um sequência de ifs sucinta e simples de entender

*v1.5 (Feita por Vicente)
-correção de acentuação
-parte da documentação do programa implementada
-alteração dos ifs das funções 2 e 5 para if else (poupa o código de processar o que não é necessário)
-substituição de algumas variáveis que começavam com letra maiúscula por minúscula (convenção de que variáveis começam com minúscula e classes com maiúscula)
-nome do programa alterado de "IdadeCalculada" para "BrincandoComIdade"
-nextLines adicionados para limpar buffer
-Melhorias no print do zodíaco (antes era printado apenas o signo, agora o signo é salvo numa variável e acoplado ao texto do print)
-string citando idade nos prints da função 5 alterado para pegar o valor da variável "idade"
-Opção de sair do programa implementada
-While implementado para gerar um loop no código e fazer com que ele sempre retorne ao menu no fim de cada funcionalidade
-While implementado também para trancar o código até que o usuário digite um input válido em cada caso, estabelecendo um tratamento dos erros e uma validação dos dados.
-dificuldades: Nenhuma. Essa versão foi relativamente simples de se fazer, pois foram essencialmente melhorias no código como um todo.

*v2.0 (Feita por Vicente e Artur)
-idade em anos, meses e dias implementada
-verificação de ano bissexto implementada
-verificação de aniversário implementada
-mais documentações no programa implementadas
-readme refinado para detalhar com maior acurácia o processo do desenvolvimento do programa
-dificuldades: Sem dúvida, a parte mais trabalhosa e desafiadora do trabalho inteiro. Desenvolver o sistema da idade em anos, meses e dias foi extremamente maçante,
pois todas as condições tiveram que ser verificadas da forma como fizemos. Nessa parte, utilizamos IAs para a realização de testes para verificar se nossa lógica 
e raciocínio estavam corretos. Utilizamos IAs como Gemini e Claude. Alguns dos prompts utilizados para que essas verificações fossem feitas foram "se calculando ano 
atual - ano nascimento usuario dá 17, a data atual é 2 de abril e o usuário nasceu dia 5 de abril, quantos anos, meses e dias ele tem e pq?" e "e o ano atual - ano 
de nascimento de usuario deu 17, o dia atual e 5 de abril e o dia de nascimento do usuario e 7 de março, qual e a idade do usuario em anos meses e dias".
-reconhecemos que a solução utilizada (verificar todas as condições possíveis) provavelmente não foi a mais eficiente e otimizada, mas foi a que encontramos no 
primeiro momento. Em futuras versões do código nosso método será provavelmente aprimorado.

*para a versão v3.0:
-trocar todo o sistema do código por um mecanismo de métodos (poupa o código de repetições e facilita a visualização)
-implementar a lógica de anos bisextos e de verificação de dias do mês em mais funcionalidades

