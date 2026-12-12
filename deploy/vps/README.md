# Instalação isolada do FlowRoute na VPS

Este Compose usa serviços, rede e volume próprios (`flowroute-finance-vps-*`). O PostgreSQL não publica nenhuma porta. A aplicação fica ligada apenas a `127.0.0.1:8311`, sem alterar Nginx, firewall ou os outros projetos.

## Preparação no servidor

Use o caminho `/opt/flowroute-finance`. Na pasta `deploy/vps`, mantenha `.env` com permissão `600`; defina `POSTGRES_PASSWORD` com um valor aleatório longo (hexadecimal, para evitar caracteres especiais na URL do banco). Para ativar a leitura de orçamentos, defina também `OPENAI_API_KEY`; a chave fica apenas no servidor. `OPENAI_MODEL` é opcional. Para os avisos de diárias, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e opcionalmente `EMAIL_FROM`, usando as credenciais SMTP do remetente `andrewu2broadcast`. O destinatário padrão é Paulo; `PER_DIEM_ALERT_DAYS` controla quantos dias antes do fim avisar. Para a integração somente leitura com o ERPNext, configure `FLOWROUTE_ERP_INTEGRATION_SECRET` com um segredo aleatório de pelo menos 32 caracteres e use o mesmo valor no serviço ERPNext Railway. Mantenha `.env` e `migrate/flowroute.snapshot.json` fora do Git.

Na raiz do pacote:

```sh
docker compose -f deploy/vps/docker-compose.yml up -d flowroute-db
```

## Primeiro administrador em uma instalação nova

Depois que a imagem estiver construída e o PostgreSQL estiver saudável, crie o primeiro administrador pelo comando interativo abaixo. Ele solicita login, e-mail, nome e senha; a senha não aparece na tela e é gravada somente como hash. O comando só funciona se ainda não houver usuários, e não há contas ou senhas padrão. Não execute este passo depois de importar o snapshot do sistema existente.

```sh
docker compose -f deploy/vps/docker-compose.yml run --build --rm --no-deps flowroute-app node server.mjs --provision-admin
```

Conclua o comando no terminal interativo da VPS. Em seguida, inicie a aplicação como descrito abaixo.

## Importação dos dados do Railway

Coloque o snapshot autorizado em `deploy/vps/migrate/flowroute.snapshot.json` e execute:

```sh
docker compose -f deploy/vps/docker-compose.yml --profile migration run --rm flowroute-migrate
```

Depois que a importação terminar, inicie a aplicação:

```sh
docker compose -f deploy/vps/docker-compose.yml up -d --build flowroute-app
```

O importador recusa gravar se o banco de destino já tiver dados. Ele transfere usuários com os hashes de senha atuais, estado da aplicação e documentos anexados; sessões ativas não são copiadas, então cada usuário fará login novamente.

## Acesso privado para conferência

Com SSH disponível, crie um túnel local:

```sh
ssh -L 8311:127.0.0.1:8311 andrew@177.7.44.229
```

Depois abra `http://localhost:8311`. A aplicação não fica exposta à Internet sem uma configuração HTTPS própria.
