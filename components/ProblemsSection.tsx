import { ProblemBlock } from "./ProblemBlock";

export function ProblemsSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      {/* Divider */}
      <div className="h-px bg-[#1e1e2a] mb-16" />

      <p className="font-mono text-[10px] text-[#ef4444] uppercase tracking-widest mb-10">
        Pontos de Melhoria Identificados
      </p>

      <div className="flex flex-col gap-6">
        <ProblemBlock
          number="01"
          title="Layout sem contenção em notebooks"
          description="Em telas de notebook (aproximadamente 1280–1440px), a largura da página está em 100% sem um max-width definido. O conteúdo se estica até as bordas e os textos ficam sem padding lateral adequado, esbarrando na borda da tela."
          impact="Experiência visual degradada para o segmento B2B que utiliza notebooks — faixa ampla dos tomadores de decisão e compradores corporativos. Transmite falta de cuidado com o site."
          solution="Adicionar um container com max-width de 1280px e padding de 0 24px em todas as seções principais do site. A correção é simples e pode ser aplicada globalmente via CSS, sem impacto no mobile ou em telas maiores."
          image={{
            src: "/images/bordas.png",
            alt: "Seção do site Simappel com textos esbarrando na borda em tela notebook",
            width: 900,
            height: 400,
          }}
        />

        <ProblemBlock
          number="02"
          title="Ausência de imagens reais da empresa"
          description="Todas as imagens do site aparentam ser fotos de banco de imagens (stock photos). Elas não mostram a operação real, os produtos, o ambiente da fábrica ou a equipe da Simappel."
          impact="Reduz a autenticidade e a conexão emocional com o visitante. Para uma empresa com 25+ anos de mercado e operação própria, o uso de stock photos dilui a credibilidade e desperdiça um diferencial competitivo valioso."
          solution="Realizar uma sessão fotográfica profissional na fábrica e com a equipe. Substituir progressivamente as stock photos por imagens reais da operação, dos produtos e das pessoas — isso comunica escala, confiança e identidade de forma que nenhuma foto genérica consegue."
        />

        <ProblemBlock
          number="03"
          title='Nome de arquivo expõe origem WhatsApp'
          description='Na página de Produtos, uma imagem possui o nome "WhatsApp Image 2025-06-13 at 11.45.54 (1)". Esse nome é indexado pelo Google como parte do conteúdo da página e aparece no código-fonte acessível ao visitante.'
          impact="Afeta o SEO da página de produtos — o Google lê o nome do arquivo como contexto da imagem, e um nome genérico não contribui para o ranqueamento. Além disso, passa imagem de amadorismo para o visitante técnico que inspeciona a página."
          solution='Renomear todos os arquivos de imagem com nomes descritivos e relevantes para o produto. Exemplo: "whatsapp-image-2025-06-13.jpg" → "bobina-papel-ondulado-simappel.jpg". O nome do arquivo é um sinal de SEO e deve descrever o conteúdo da imagem.'
        />

        <ProblemBlock
          number="04"
          title='Telefone sem link "tel:" no header e footer'
          description='O número "(32) 9 9186-0050" aparece como texto simples no header e no footer do site. Em dispositivos móveis, o usuário precisa selecionar e copiar o número manualmente para iniciar uma ligação.'
          impact="Perda direta de conversões mobile. Visitantes que chegam pelo celular — muitas vezes em contexto de decisão rápida — não conseguem ligar com um toque. O atrito desnecessário aumenta a taxa de abandono."
          solution='Envolver o número de telefone com uma tag âncora com o protocolo tel:. A implementação é de uma linha e não altera a aparência visual para usuários desktop.'
          codeBlock={[
            {
              label: "Antes",
              code: "(32) 9 9186-0050",
            },
            {
              label: "Depois",
              code: '<a href="tel:+5532991860050">(32) 9 9186-0050</a>',
            },
          ]}
        />

        <ProblemBlock
          number="05"
          title='Botões "Saiba mais" redirecionam direto para orçamento'
          description='Todos os botões "Saiba mais" nas páginas de bobinas apontam para o popup de orçamento (#elementor-action...). Não existem páginas de produto com especificações técnicas — o único CTA disponível é solicitar preço.'
          impact="O visitante que busca informação técnica antes de decidir (gramatura, dimensões, aplicações) não tem onde ir. Isso gera desistência — o CTA de orçamento pressupõe que o cliente já está pronto para comprar, o que raramente é o caso numa primeira visita."
          solution='Criar páginas individuais de produto com especificações técnicas completas. O botão "Saiba mais" deve levar a informação — o botão de orçamento deve ser um CTA secundário dentro da página de produto, ativado após o visitante ter se informado.'
        />
      </div>
    </section>
  );
}
