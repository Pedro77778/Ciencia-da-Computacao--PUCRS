//AUTORES:  Pedro Molinaro Reis Sant'Anna (Matrícula: 26106985), Vicente Schmidt Rodrigues (Matrícula: 26107097) e Artur Eduardo Pielewski Silva (Matrícula: 26106336)

import java.util.Scanner;

public class BrincandoComIdade
{
    public static void main(String[] args) 
    {
        short anoAtual = 2026;
        short mesAtual = 4;
        short diaAtual = 7;
        short escolha = 0;
        
        int mesAnt = mesAtual-1;
        
        while (escolha != 6) //Para de executar quando a opção 6 for selecionada
        {
            System.out.print('\f'); //LIMPA o terminal automaticamente
            System.out.println("Escolha uma funcionalidade:");
            System.out.println("1. Idade (anos completos, meses, dias)");
            System.out.println("2. Signo do Zodíaco");
            System.out.println("3. Contador de batimentos cardíacos");
            System.out.println("4. Dias vividos");
            System.out.println("5. O que os gênios faziam na sua idade?");
            System.out.println("6. Sair do programa");

            Scanner leitor = new Scanner (System.in); //scanner "leitor"
            escolha = leitor.nextShort();
            System.out.print('\f');

            if (escolha == 1)
            {
                System.out.println("1. Idade (anos completos, meses, dias)");
                System.out.println("Em que ano você nasceu? (Digite apenas o ano)");

                boolean anoValido = false;
                short nascAno = 0;
                while (anoValido == false) //repete até valor válido ser digitado por usuário
                {
                    nascAno = leitor.nextShort();
                    if (nascAno >= 1900 && nascAno <= anoAtual) //ano deve ser maior ou igual a 1900 e deve ser menor ou igual ao atual
                    {
                        anoValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }
                
                System.out.println("Em que mês você nasceu? (1-12)");
                boolean mesValido = false;
                short nascMes = 0;
                while (mesValido == false) //repete até valor válido ser digitado por usuário
                {
                    nascMes = leitor.nextShort();
                    if (nascMes >= 1 && nascMes <= 12) //existem apenas 12 meses
                    {
                        mesValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }

                System.out.println("Em que dia do mês você nasceu?");
                boolean diaValido = false;
                short nascDia = 0;
                while (diaValido == false) //repete até valor válido ser digitado por usuário
                {
                    nascDia = leitor.nextShort();
                    if (nascDia >= 1 && nascDia <= 31) //o máximo de dias em um mês são 31
                    {
                        diaValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }
                //define valores placeholders caso nenhuma modificação seja feita
                int diasMesNasc = 31;
                int diasMesAtual = 31;
                int diasMesAnt = 31;
        
                //definição de variáveis temporárias
                int aux;
                int dias = 0;
                int ano = 0;
                
                
                //Verificação dias do mês nascimento
                aux = nascMes;
                ano = nascAno;
                if (aux == 2) // se for fevereiro
                {
                    //verifica bissexto
                    if ( (ano % 400 == 0) || ( (ano % 4 == 0) && (ano % 100 != 0)))
                    {
                        dias = 29;
                    }
                    else
                    {
                        dias = 28;
                    }
                }
                else if (aux == 1||aux == 3||aux == 5||aux == 7||aux == 8||aux == 10||aux == 12) // se for outro mês e for dentre os que possuem 31 dias
                {
                    dias = 31;
                }
                else // se não for nenhum dos outros é um dos meses que possui 30 dias
                {
                    dias = 30;
                }
                diasMesNasc = dias;
                //o processo se repete para verificar o número de dias dos meses atual e anterior ao atual
                
                //Verificação dias do mês atual
                aux = mesAtual;
                ano = anoAtual;
                if (aux == 2)
                {
                    //verifica bissexto
                    if ( (ano % 400 == 0) || ( (ano % 4 == 0) && (ano % 100 != 0)))
                    {
                        dias = 29;
                    }
                    else
                    {
                        dias = 28;
                    }
                }
                else if (aux == 1||aux == 3||aux == 5||aux == 7||aux == 8||aux == 10||aux == 12)
                {
                    dias = 31;
                }
                else
                {
                    dias = 30;
                }
                diasMesAtual = dias;
                
                //Verificação dias do mês anterior
                aux = mesAnt;
                ano = anoAtual;
                if (aux == 2)
                {
                    //verifica bissexto
                    if ( (ano % 400 == 0) || ( (ano % 4 == 0) && (ano % 100 != 0)))
                    {
                        dias = 29;
                    }
                    else
                    {
                        dias = 28;
                    }
                }
                else if (aux == 1||aux == 3||aux == 5||aux == 7||aux == 8||aux == 10||aux == 12)
                {
                    dias = 31;
                }
                else
                {
                    dias = 30;
                }
                diasMesAnt = dias;
                
                int idadeAnos = anoAtual - nascAno; //cálculo base para definir a idade em anos. será alterado conforme a disposição e distância entre dias e meses, caso necessário
                int idadeMes = 0; //valor inicial, não será modificado se não houver distância entre os meses
                int idadeDias = 0; //valor inicial, não será modificado se não houver distância entre os dias
                
                if (nascMes == mesAtual) //se o mês de nascimento for o mesmo que o atual
                {
                    if (diaAtual > nascDia) //se o dia atual for maior que o dia de nascimento
                    {
                        idadeDias = diaAtual-nascDia; //é feito o cálculo básico mais simples para calcular a distância entre o dia atual e o dia de nascimento
                    }
                    else if (diaAtual < nascDia) //caso o dia de nascimento seja maior que o dia atual
                    {
                        idadeMes = 11; //como o mês é o mesmo em ambos e o dia de nascimento está à frente do dia atual, é evidente que a distância de meses é 11
                        idadeAnos = idadeAnos-1; //desconta um ano visto que há um "atraso" para chegar ao dia do nascimento 
                        idadeDias = diasMesAnt-(nascDia - diaAtual); //subtrai a distância entre os dias do total de dias do mês anterior para obter quantos dias já se passaram desde o dia de nascimento
                    }
                }
                else //se os meses forem diferentes
                {
                    if (nascMes < mesAtual) //se o mês atual for maior que o mês de nascimento
                    {
                        idadeMes = mesAtual-nascMes; //faz o cálculo básico para verificar a distância entre os meses. será alterado dependendo do caso em que entrar
                        if (nascDia < diaAtual) //se o dia atual estiver à frente do dia de nascimento
                        {
                            idadeDias = diaAtual-nascDia; //faz o cálculo básico de distância de dias
                        }
                        else if (nascDia > diaAtual) //se o dia de nascimento estiver à frente do dia atual
                        {
                            idadeAnos = idadeAnos-1; //significa que está atrasado um ano
                            idadeMes = idadeMes-1; //também significa que está atrasado um mês
                            idadeDias = diasMesAnt-(nascDia-diaAtual); //subtrai a distância entre os dias do total de dias do mês anterior para obter quantos dias já se passaram desde o dia de nascimento
                        }
                    }
                    else if (nascMes > mesAtual) //se o mês de nascimento for maior que o mês atual
                    {
                        idadeAnos = idadeAnos-1; //subtrai um ano por estar "atrasado"
                        if (diaAtual > nascDia)
                        {
                            idadeMes = 12-(nascMes-mesAtual); //como está "atrasado", diminui do ano anterior a distância entre os 2 meses analisados para ver quantos meses se passaram
                            idadeDias = diaAtual-nascDia; //cálculo básico para ver a distância entre os dias
                        }
                        else if (diaAtual < nascDia) //se o mês de nascimento for menor que o mês atual
                        {
                            idadeMes = 12 - (nascMes-mesAtual) - 1; //mesma coisa que o contrário dessa condição mas novamente -1 já que mais os dias estão atrasados
                            idadeDias = diasMesAnt - (nascDia - diaAtual); ////subtrai a distância entre os dias do total de dias do mês anterior para obter quantos dias já se passaram desde o dia de nascimento
                        }
                    }
                }
                System.out.println("Idade: " + idadeAnos + " anos, "+idadeMes+" meses e "+idadeDias+" dias."); //Faz o print (aleluia)
                
                //Verificação de aniversário
                int mesesFaltando = 0;
                int diasFaltando = 0;
                if (mesAtual == nascMes && diaAtual == nascDia) //se for exatamente o dia do aniversário
                {
                    System.out.println("Parabéns! Hoje é seu aniversário.");
                }
                else if (nascMes > mesAtual) //se faltar x meses p/ aniversário
                {
                    mesesFaltando = nascMes - mesAtual; //cálculo básico para calcular meses que faltam
                    if (nascDia > diaAtual) //se o dia de nascimento estiver à frente do dia atual
                    {
                        diasFaltando = nascDia - diaAtual; //cálculo básico para calcular dias que faltam
                    }
                    else if (nascDia < diaAtual) //se o dia atual estiver à frente do dia de nascimento
                    {
                        mesesFaltando = mesesFaltando - 1; //desconta um mês já que os dias estão "atrasados"
                        diasFaltando = diasMesAtual - (diaAtual - nascDia); //dias restantes no mês atual até o aniversário
                    }
                }
                else if (nascMes < mesAtual) //se aniversário já passou dentro do ano
                {
                    mesesFaltando = 12 - (mesAtual - nascMes); //meses restantes até o aniversário do próximo ano
                    if (nascDia > diaAtual) //se o dia de nascimento estiver à frente do dia atual
                    {
                        diasFaltando = nascDia - diaAtual; //cálculo básico para calcular dias que faltam
                    }
                    else if (nascDia < diaAtual) //se o dia atual estiver à frente do dia de nascimento
                    {
                        mesesFaltando = mesesFaltando - 1; //desconta um mês já que os dias estão "atrasados"
                        diasFaltando = diasMesAtual - (diaAtual - nascDia); //dias restantes no mês atual até o aniversário
                    }
                }
                System.out.println("Faltam " + mesesFaltando + " meses e " + diasFaltando + " dias para seu próximo aniversário.");
                leitor.nextLine(); //limpa buffer para garantir envio correto do próximo input
            }

            
            
            if (escolha == 2)
            {
                System.out.println("2. Signo Zodíaco");
                System.out.println("Em que mês você nasceu? Digite um número de 1 a 12.");
                boolean mesValido = false;
                short zodiacoMes = 0;
                while (mesValido == false)
                {
                    zodiacoMes = leitor.nextShort();
                    if (zodiacoMes < 13 && zodiacoMes > 0) //deve ser de 1 a 12 (mês que exista)
                    {
                        mesValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }

                System.out.println("Em que dia você nasceu? Digite numericamente.");
                boolean diaValido = false;
                short zodiacoDia = 0;
                short diasMesMax = 31;
                
                while (diaValido == false)
                {
                    zodiacoDia = leitor.nextShort();
                    if (zodiacoDia <= diasMesMax && zodiacoDia > 0)
                    {
                        diaValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }

                String zodiaco = "N/A"; //valor padrão/placeholder caso nenhuma condição seja atendida
                
                //cada condição a seguir verifica qual é o mês e se o dia informado pelo usuário está dentro do intervalo daquele mês que condiz com o signo daquela condição
                if (zodiacoMes == 3 && zodiacoDia >= 21 && zodiacoDia <= 31 || zodiacoMes == 4 && zodiacoDia >= 1 && zodiacoDia <= 20) 
                {
                    zodiaco = "Áries"; //Áries: 21 de março a 20 de abril 
                } 
                else if (zodiacoMes == 4 && zodiacoDia >= 21 && zodiacoDia <= 30 || zodiacoMes == 5 && zodiacoDia >= 1 && zodiacoDia <= 20) 
                {
                    zodiaco = "Touro"; //Touro: 21 de abril a 20 de maio
                } 
                else if (zodiacoMes == 5 && zodiacoDia >= 21 && zodiacoDia <= 31 || zodiacoMes == 6 && zodiacoDia >= 1 && zodiacoDia <= 20) 
                {
                    zodiaco = "Gêmeos"; //Gêmeos: 21 de maio a 20 de junho
                } 
                else if (zodiacoMes == 6 && zodiacoDia >= 21 && zodiacoDia <= 30 || zodiacoMes == 7 && zodiacoDia >= 1 && zodiacoDia <= 22) 
                {
                    zodiaco = "Câncer"; //Câncer: 21 de junho a 22 de julho
                }        
                else if (zodiacoMes == 7 && zodiacoDia >= 23 && zodiacoDia <= 31 || zodiacoMes == 8 && zodiacoDia >= 1 && zodiacoDia <= 22) 
                {
                    zodiaco = "Leão"; //Leão: 23 de julho a 22 de agosto
                } 
                else if (zodiacoMes == 8 && zodiacoDia >= 23 && zodiacoDia <= 31 || zodiacoMes == 9 && zodiacoDia >= 1 && zodiacoDia <= 22) 
                {
                    zodiaco = "Virgem"; //Virgem: 23 de agosto a 22 de setembro
                } 
                else if (zodiacoMes == 9 && zodiacoDia >= 23 && zodiacoDia <= 30 || zodiacoMes == 10 && zodiacoDia >= 1 && zodiacoDia <= 22) 
                {
                    zodiaco = "Libra"; //Libra: 23 de setembro a 22 de outubro
                } 
                else if (zodiacoMes == 10 && zodiacoDia >= 23 && zodiacoDia <= 31 || zodiacoMes == 11 && zodiacoDia >= 1 && zodiacoDia <= 21) 
                {
                    zodiaco = "Escorpião"; //Escorpião: 23 de outubro a 21 de novembro
                } 
                else if (zodiacoMes == 11 && zodiacoDia >= 22 && zodiacoDia <= 30 || zodiacoMes == 12 && zodiacoDia >= 1 && zodiacoDia <= 21) 
                {
                    zodiaco = "Sagitário"; //Sagitário: 22 de novembro a 21 de dezembro
                } 
                else if (zodiacoMes == 12 && zodiacoDia >= 22 && zodiacoDia <= 31 || zodiacoMes == 1 && zodiacoDia >= 1 && zodiacoDia <= 20) 
                {
                    zodiaco = "Capricórnio"; //Capricórnio: 22 de dezembro a 20 de janeiro
                } 
                else if (zodiacoMes == 1 && zodiacoDia >= 21 && zodiacoDia <= 31 || zodiacoMes == 2 && zodiacoDia >= 1 && zodiacoDia <= 18) 
                {
                    zodiaco = "Aquário"; //Aquário: 21 de janeiro a 18 de fevereiro
                } 
                else if (zodiacoMes == 2 && zodiacoDia >= 19 && zodiacoDia <= 28 || zodiacoMes == 3 && zodiacoDia >= 1 && zodiacoDia <= 20)
                //O ideal aqui seria verificar a lógica do bissexto, mas por enquanto definimos o ano como sendo um normal
                {
                    zodiaco = "Peixes"; //Peixes: 19 de fevereiro a 20 de março
                }
                System.out.println("Seu signo do zodíaco é: "+zodiaco);
                leitor.nextLine(); //limpa buffer para garantir envio correto do próximo input
            }

            
            
            if (escolha == 3)
            {
                System.out.println("3. Contador de batimentos cardíacos aproximados");
                System.out.println("Batimentos cardíacos médios de uma pessoa por minuto: 80.");

                System.out.println("Em que ano você nasceu?");

                boolean anoValido = false;
                long ano = 0;
                while (anoValido == false) //como os outros whiles, só continua o código quando o ano digitado for um condizente
                {
                    ano = leitor.nextShort();
                    if (ano > 0 && ano <= anoAtual)
                    {
                        anoValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }

                long anosVividos = anoAtual - ano; //2026 - Ano em que a pessoa nasceu
                long diasVividos = anosVividos * 365; //anos vividos vezes dias por ano

                long batimentosCardiacos = diasVividos * 115200; //Por dia de batimentos card = 80 * 60 * 24 = 115.200
                System.out.println("Seu coração já bateu aproximadamente " + batimentosCardiacos + " vezes.");
                leitor.nextLine(); //limpa buffer para garantir envio correto do próximo input
            }

    
            
            if (escolha == 4)
            {
                System.out.println("4. Dias Vividos");
                System.out.println("Em que ano você nasceu?");

                boolean anoValido = false;
                short ano = 0;
                while (anoValido == false) //como os outros whiles, só continua o código quando o ano digitado for um condizente
                {
                    ano = leitor.nextShort();
                    if (ano > 0 && ano <= anoAtual)
                    {
                        anoValido = true;
                    }
                    else
                    {
                        System.out.println("O número digitado é inválido. Tente novamente.");
                    }
                }

                int anosVividos = anoAtual - ano; //2026 - Ano em que a pessoa nasceu
                int diasVividos = anosVividos * 365; //anos vividos vezes dias por ano

                System.out.println("Você já viveu aproximadamente " + diasVividos + " dias.");
                leitor.nextLine(); //limpa buffer para garantir envio correto do próximo input
            }

            
            if (escolha == 5) 
            {
                System.out.println("5. O que os gênios faziam na sua idade?");
                System.out.println("Quantos anos você tem? Digite um número entre 10 e 70.");

                boolean numValido = false;
                short idade = 0;
                while (numValido == false) //só continua o código quando um número dentro do intervalo definido for digitado
                {
                    idade = leitor.nextShort();
                    if (idade >= 10 && idade <= 70)
                    {
                        numValido = true;
                    }
                    else
                    {
                        System.out.println("A idade digitada não está dentro do intervalo requisitado. Tente novamente.");
                    }
                }

                // \n dentro do string faz com que o texto vá para a próxima linha
                
                if (idade == 10) 
                {
                    System.out.println(idade+" anos — Wolfgang Amadeus Mozart: Já era um compositor \nveterano e estava escrevendo sua primeira ópera, \nApollo et Hyacinthus, após anos se apresentando \npara a realeza europeia.");
                } 
                else if (idade == 11) 
                {
                    System.out.println(idade+" anos — Pablo Picasso: Ingressou na Escola de Belas Artes \nde Barcelona, demonstrando uma habilidade técnica que \nsuperava a de artistas adultos formados.");
                } 
                else if (idade == 12) 
                {
                    System.out.println(idade+" anos — Blaise Pascal: Sem nunca ter tido aulas formais de matemática, \ndescobriu sozinho que a soma dos ângulos de \num triângulo é igual a dois ângulos retos.");
                } 
                else if (idade == 13) 
                {
                    System.out.println(idade+" anos — Rayssa Leal: Tornou-se a medalhista olímpica mais jovem da história do Brasil \nao conquistar a prata no skate street nos Jogos de Tóquio, \nencantando o mundo com seu talento precoce.");
                } 
                else if (idade == 14) 
                {
                    System.out.println(idade+" anos — Bobby Fischer: Tornou-se o Campeão de Xadrez dos \nEstados Unidos, sendo o mais jovem da \nhistória a conquistar o título nacional adulto.");
                } 
                else if (idade == 15) 
                {
                    System.out.println(idade+" anos— Louis Braille: Desenvolveu o sistema Braille de \nleitura para cegos, adaptando um método de comunicação \ntátil militar para criar um alfabeto funcional.");
                } 
                else if (idade == 16) 
                {
                    System.out.println(idade+" anos — Greta Thunberg: Ganhou destaque mundial ao iniciar um movimento global \nde greve escolar pelo clima, sendo posteriormente indicada \nao Prêmio Nobel da Paz e eleita a \"Pessoa do ano\" pela revista Time.");
                } 
                else if (idade == 17) 
                {
                    System.out.println(idade+" anos — Malala Yousafzai: Tornou-se a pessoa mais jovem \nda história a receber o Prêmio Nobel da Paz por \nsua luta pelo direito das mulheres à educação.");
                } 
                else if (idade == 18) 
                {
                    System.out.println(idade+" anos — Mary Shelley: Começou a escrever Frankenstein, \ncriando as bases do gênero de ficção científica \nmoderna durante um verão chuvoso na Suíça.");
                } 
                else if (idade == 19) 
                {
                    System.out.println(idade+" anos — Mark Zuckerberg: Lançou a primeira versão do \nFacebook (então 'TheFacebook') de dentro do \nseu dormitório na Universidade de Harvard.");
                } 
                else if (idade == 20) 
                {
                    System.out.println(idade+" anos — Malala Yousafzai: Tornou-se a Mensageira da Paz da ONU, \na pessoa mais jovem a receber tal honraria, consolidando \nsua influência global após anos de ativismo iniciados na adolescência.");
                } 
                else if (idade == 21) 
                {
                    System.out.println(idade+" anos — Steve Jobs: Fundou a Apple na garagem de seus pais \njunto com Steve Wozniak, lançando o computador Apple I \nno mesmo ano.");
                } 
                else if (idade == 22) 
                {
                    System.out.println(idade+" anos — Charles Darwin: Embarcou no navio HMS Beagle para \numa viagem de 5 anos que serviria de base para sua teoria \nda evolução por seleção natural.");
                } 
                else if (idade == 23) 
                {
                    System.out.println(idade+" anos — Jane Austen: Concluiu o manuscrito original de \nOrgulho e Preconceito (então intitulado First Impressions), \ncriando uma das obras literárias mais lidas e adaptadas de todos os tempos.");
                } 
                else if (idade == 24) 
                {
                    System.out.println(idade+" anos — Orson Welles: Escreveu, dirigiu e protagonizou \nCidadão Kane, frequentemente citado como o maior filme \nda história do cinema.");
                } 
                else if (idade == 25) 
                {
                    System.out.println(idade+" anos — Alexander Graham Bell: Concedeu a primeira patente \ndo Telefone, mudando para sempre a comunicação global.");
                } 
                else if (idade == 26) 
                {
                    System.out.println(idade+" anos — Albert Einstein: Publicou a Teoria da Relatividade \nRestrita enquanto trabalhava como um simples técnico \nem um escritório de patentes.");
                } 
                else if (idade == 27) 
                {
                    System.out.println(idade+" anos — Martin Luther King Jr.: Liderou o boicote aos \nônibus em Montgomery, tornando-se o rosto do movimento \npelos direitos civis nos EUA.");
                } 
                else if (idade == 28) 
                {
                    System.out.println(idade+" anos — Michelangelo: Recebeu a encomenda para esculpir \no David, transformando um bloco de mármore rejeitado \nem uma das esculturas mais famosas do mundo.");
                } 
                else if (idade == 29) 
                {
                    System.out.println(idade+" anos — Alexander Fleming: (Embora tenha descoberto a \npenicilina mais tarde), aos 29 ele já era um médico \nrenomado publicando estudos cruciais sobre a imunidade bacteriana.");
                } 
                else if (idade == 30) 
                {
                    System.out.println(idade+" anos — Jeff Bezos: Pediu demissão de Wall Street para \nfundar a Amazon em uma garagem, focada inicialmente \nem livros.");
                } 
                else if (idade == 31) 
                {
                    System.out.println(idade+" anos — J.K. Rowling: Publicou Harry Potter e a Pedra \nFilosofal após o manuscrito ser rejeitado por 12 editoras.");
                } 
                else if (idade == 32) 
                {
                    System.out.println(idade+" anos — Alexander Graham Bell: (Correção de marco) Já \nhavia patenteado o telefone e fundado a Bell Telephone \nCompany, expandindo a comunicação mundial.");
                } 
                else if (idade == 33) 
                {
                    System.out.println(idade+" anos — Jesus Cristo: De acordo com a tradição cristã, \neste foi o ano de sua crucificação e o início da expansão \ndo Cristianismo.");
                } 
                else if (idade == 34) 
                {
                    System.out.println(idade+" anos — Amelia Earhart: Tornou-se a primeira mulher a \nvoar sozinha sobre o Oceano Atlântico em um voo sem \nescalas.");
                } 
                else if (idade == 35) 
                {
                    System.out.println(idade+" anos — Thomas Edison: Inaugurou a primeira central \nelétrica comercial do mundo em Nova York, iluminando \na era da eletricidade.");
                } 
                else if (idade == 36) 
                {
                    System.out.println(idade+" anos — Marilyn Monroe: Faleceu precocemente, já \nconsolidada como o maior ícone cultural e sex symbol \ndo século XX.");
                } 
                else if (idade == 37) 
                {
                    System.out.println(idade+" anos — Vincent van Gogh: Pintou algumas de suas obras \nmais famosas, como A Noite Estrelada, pouco antes de \nsua morte.");
                } 
                else if (idade == 38) 
                {
                    System.out.println(idade+" anos — Neil Armstrong: Tornou-se o primeiro ser humano \na pisar na Lua, realizando o \"salto gigante para a humanidade\".");
                } 
                else if (idade == 39) 
                {
                    System.out.println(idade+" anos — Stan Lee: Criou o Quarteto Fantástico, dando \níncio à revolução dos super-heróis humanizados na Marvel.");
                } 
                else if (idade == 40) 
                {
                    System.out.println(idade+" anos — Coco Chanel: Já havia revolucionado a moda \nfeminina com o lançamento do perfume Chanel No. 5 \ne o conceito do \"pretinho básico\".");
                } 
                else if (idade == 41) 
                {
                    System.out.println(idade+" anos — Cristóvão Colombo: Convenceu os reis da Espanha \na financiar sua viagem e chegou às Américas, mudando \no mapa do mundo conhecido.");
                } 
                else if (idade == 42) 
                {
                    System.out.println(idade+" anos — Marie Curie: Recebeu a nomeação para a cátedra \na Sorbonne após a morte de Pierre, consolidando-se \ncomo a primeira mulher a lecionar na universidade.");
                } 
                else if (idade == 43) 
                {
                    System.out.println(idade+" anos — Mahatma Gandhi: Retornou à Índia após anos \nna África do Sul e começou a organizar os movimentos \nde resistência não-violenta contra o domínio britânico.");
                } 
                else if (idade == 44) 
                {
                    System.out.println(idade+" anos — Walt Disney: Lançou o filme Música, Maestro! \ne focava na reestruturação de seu estúdio no pós-guerra, \nexpandindo seu império de animação.");
                } 
                else if (idade == 45) 
                {
                    System.out.println(idade+" anos — Charles Darwin: Estava profundamente imerso \nem seu estudo sobre cracas, que serviu como base \nempírica final para validar sua teoria da seleção natural.");
                } 
                else if (idade == 46) 
                {
                    System.out.println(idade+" anos — Abraham Lincoln: Proferiu o famoso discurso \n\"Uma Casa Dividida\", que o catapultou ao cenário nacional \ndurante os debates contra Stephen A. Douglas.");
                } 
                else if (idade == 47) 
                {
                    System.out.println(idade+" anos — Barack Obama: Tornou-se o primeiro afro-americano \na ser eleito Presidente dos Estados Unidos.");
                }

                else if (idade == 48) 
                {
                    System.out.println(idade+" anos — Julia Child: Lançou seu primeiro livro de \nculinária (Mastering the Art of French Cooking), \nprovando que nunca é tarde para começar uma nova carreira.");
                } 
                else if (idade == 49) 
                {
                    System.out.println(idade+" anos — Abraham Lincoln: Perdeu a eleição para o \nSenado, mas os debates o tornaram tão famoso que, \nlogo depois, ele seria eleito Presidente dos EUA.");
                } 
                else if (idade == 50) 
                {
                    System.out.println(idade+" anos — Leonardo da Vinci: Começou a pintar a Mona \nLisa, a obra de arte mais famosa e misteriosa de \ntodos os tempos.");
                } 
                else if (idade == 51) 
                {
                    System.out.println(idade+" anos — Abraham Lincoln: Foi eleito o 16º Presidente dos \nEstados Unidos, liderando o país durante sua maior \ncrise interna, a Guerra Civil.");
                } 
                else if (idade == 52) 
                {
                    System.out.println(idade+" anos — Ray Kroc: Conheceu os irmãos McDonald e iniciou \na expansão da franquia, transformando a pequena \nlanchonete em um modelo de negócio global.");
                } 
                else if (idade == 53) 
                {
                    System.out.println(idade+" anos — Isaac Newton: Foi nomeado Guardião da Casa da \nMoeda Real, aplicando sua genialidade para reformar \na economia e caçar falsificadores de moedas.");
                } 
                else if (idade == 54) 
                {
                    System.out.println(idade+" anos — Leonardo da Vinci: Trabalhava em Roma para \no Vaticano, realizando estudos pioneiros de hidrologia \ne anatomia para o Papa Leão X.");
                } 
                else if (idade == 55) 
                {
                    System.out.println(idade+" anos — Mahatma Gandhi: Intensificou suas campanhas \nde desobediência civil na Índia, tornando-se o símbolo \ndefinitivo da resistência pacífica contra o Império Britânico.");
                } 
                else if (idade == 56) 
                {
                    System.out.println(idade+" anos — Charles Darwin: Publicou A Expressão das Emoções \nno Homem e nos Animais, expandindo sua teoria evolutiva \npara o campo da psicologia.");
                } 
                else if (idade == 57) 
                {
                    System.out.println(idade+" anos — Karl Marx: Publicou a segunda edição alemã \nde O Capital, consolidando sua influência sobre os \nmovimentos econômicos globais.");
                } 
                else if (idade == 58) 
                {
                    System.out.println(idade+" anos — Thomas Edison: Aperfeiçoou o fonógrafo e \nregistrou dezenas de patentes, demonstrando que sua \ninventividade permanecia no auge na maturidade.");
                } 
                else if (idade == 59) 
                {
                    System.out.println(idade+" anos — Alfred Hitchcock: Dirigiu e lançou Um Corpo \nque Cai (Vertigo), frequentemente citado como um dos \nfilmes mais tecnicamente perfeitos da história.");
                } 
                else if (idade == 60) 
                {
                    System.out.println(idade+" anos — Colonel Sanders: Ainda operava seu restaurante \ne motel em Corbin, Kentucky, antes de a nova rodovia \no forçar a vender tudo e recomeçar aos 65.");
                } 
                else if (idade == 61) 
                {
                    System.out.println(idade+" anos — Leonardo da Vinci: Mudou-se para a França a \nconvite do rei Francisco I, levando consigo a Mona Lisa, \nna qual trabalhou até o fim da vida.");
                } 
                else if (idade == 62) 
                {
                    System.out.println(idade+" anos — J.R.R. Tolkien: Publicou o primeiro volume de \nO Senhor dos Anéis (A Sociedade do Anel), criando o \npilar da literatura de fantasia moderna.");
                } 
                else if (idade == 63) 
                {
                    System.out.println(idade+" anos — Immanuel Kant: Publicou a Crítica da Razão \nPrática, consolidando-se como um dos filósofos mais \ninfluentes da história ocidental.");
                } 
                else if (idade == 64) 
                {
                    System.out.println(idade+" anos — Bernardo de Gálvez: Atuou em vitórias militares decisivas que garantiram a \nindependência dos EUA, mostrando vigor na maturidade.");
                } 
                else if (idade == 65) 
                {
                    System.out.println(idade+" anos — Colonel Sanders: Após anos de tentativas, \nfinalmente fundou a franquia KFC, provando que o \nsucesso global pode vir após a aposentadoria.");
                } 
                else if (idade == 66) 
                {
                    System.out.println(idade+" anos — Benjamin Franklin: Publicou partes de sua \nfamosa Autobiografia e continuou suas experiências \ncientíficas enquanto atuava na política colonial.");
                } 
                else if (idade == 67) 
                {
                    System.out.println(idade+" anos — Frank Lloyd Wright: Iniciou o projeto da \nCasa da Cascata (Fallingwater), uma das maiores \nobras-primas da arquitetura mundial.");
                } 
                else if (idade == 68) 
                {
                    System.out.println(idade+" anos — Frank Lloyd Wright: Concluiu a construção da \nCasa da Cascata, demonstrando que seu auge criativo \nocorreu na terceira idade.");
                } 
                else if (idade == 69) 
                {
                    System.out.println(idade+" anos — Ronald Reagan: Tornou-se o homem mais velho \naté então a ser eleito Presidente dos Estados Unidos, \niniciando uma nova era econômica.");
                } 
                else if (idade == 70) 
                {
                    System.out.println(idade+" anos — Benjamin Franklin: Partiu para a França \ncomo embaixador dos EUA, onde sua diplomacia garantiu \no apoio crucial na Guerra de Independência.");
                }
                leitor.nextLine(); //limpa buffer para garantir envio correto do próximo input
            }
            
            if (escolha == 6)
            {
                System.out.println("Saindo do programa...");
                //Assim que essa mensagem for mostrada, o while vai parar de executar, visto que o while principal executa apenas enquanto a escolha 6 não for selecionada
            }
            else
            {
                System.out.println(); //adiciona uma linha vazia por estética
                System.out.println("Entre qualquer valor no input para retornar ao menu.");
                String retornar = leitor.nextLine();
                //Aqui o código retorna ao início devido ao while
            }
        }
    }
}
