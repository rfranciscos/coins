Fala senhores!
Obrigado pelo tempo, curti fazer o projetinho.

Core
Queria falar um pouco sobre as mudanças que eu faria, explicar um pouquinho para vocês o que eu acho que tem que
melhorar,
o que eu acho que eu não fiz tão bem. Começar falando sobre a parte do core. Eu acho que, poderia ter
melhorado ali a parte da validação. O João até falou de tentar abstrair um pouco, então acho que ali ficou como uma
tarefa. Dar uma refatorada, abstrair ele um pouco e melhorar a leitura. Um segundo ponto que eu acho que é importante,
eu acho que estava até como uma task extra. Dentro das classes, vocês viram que fui colocando tudo como public.
Algumas coisas ali não deveriam ser public. Eu só não fiz a mudança porque iria impactar nos testes, eu estava tentando
ser o mais simples possível. Se eu definir algo como privado ou protegido, eu teria que criar a classe mock para poder
implementar e conseguir acessar. Se eu definir algo como privado, eu não vou conseguir acessar por fora. E nos testes
ali, eu preferi nessa versão deixar tudo public para que facilitasse na hora de fazer o teste. Mas então ali eu acho que
alguns métodos e propriedades deveriam estar como privado ou ao menos protegido. E também com read-only para a gente
garantir a imutabilidade.

Validação
O segundo ponto da validação, eu acho que daria para melhorar bem a parte das exceções. Eu
também preferi usar throw e capturar lá no final para simplificar. Mas eu acho que teriam implementações melhores,
talvez até sem throw e retornando a própria mensagem em si.

Comunicação
E o último de comunicação, esse a gente nem chegou a iniciar ele. Não é algo que eu tenho costume de fazer, de
trabalhar, mas já fiz algumas coisas no passado. E acho que o
caminho que eu seguiria seria utilizar o próprio Node. Ele tem lá aqueles modelinhos para você fazer a execução bin.
Então eu acho que eu iria por esse caminho.
Definiria um arquivo TypeScript com a logica CLI. Eu não optaria por fazer talvez Bash, eu faria ele em próprio
Node e aí capturando tanto o standard in e standard
out.

Isso foi um pouco do que pensei, do que eu acho que deveria melhorar. E mais uma vez obrigado pelo tempo de
vocês, foi massa fazer o projeto. Valeu.
