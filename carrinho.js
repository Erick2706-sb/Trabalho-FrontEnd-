
var $div_lista_carrinho;
var $span_total_itens_carrinho;
var $span_total_valor_carrinho;

// Carrega o carrinho salvo 
var arr_carrinho = [];
var obj_carrinho_storage = JSON.parse( localStorage.getItem("carrinho") );

if ( obj_carrinho_storage === null ){
    arr_carrinho = [];
}
else{
    arr_carrinho = obj_carrinho_storage;
}

$( function() {

    console.log('carrinho.js -> $(function() {...');

    $div_lista_carrinho        = $('#div_lista_carrinho');
    $span_total_itens_carrinho = $('#span_total_itens_carrinho');
    $span_total_valor_carrinho = $('#span_total_valor_carrinho');

    ler_carrinho();

});

// Grava o array atual no localStorage
function atualiza_local_storage_carrinho(){
    var str_dados = JSON.stringify(arr_carrinho);
    localStorage.setItem('carrinho', str_dados);
}

// Monta a lista de itens na tela a partir do array arr_carrinho
function ler_carrinho()
{
    console.log('ler_carrinho()');
    $div_lista_carrinho.html('');

    if ( arr_carrinho.length === 0 ){
        $div_lista_carrinho.html('<div class="carrinho_vazio">Seu carrinho está vazio.</div>');
    }

    var total_itens = 0;
    var total_valor = 0;

    for (var i=0; i<arr_carrinho.length; i++) {
        var item       = arr_carrinho[i];
        var valor_unit = Number(item.valor);
        var qtd        = Number(item.quantidade);
        var subtotal   = valor_unit * qtd;

        total_itens += qtd;
        total_valor += subtotal;

        $div_lista_carrinho.append(
             ' <div class="item_carrinho" data-indice="'+i+'">'
            +'    <div class="linha_topo">'
            +'        <div class="nome">'+item.nome+'</div>'
            +'        <div class="bt_remover" title="Remover">🗑️</div>'
            +'    </div>'
            +'    <div class="valor">R$ '+valor_unit.toFixed(2)+' / un</div>'
            +'    <div class="linha_qtd">'
            +'        <span>Qtd: <input type="number" class="inp_qtd_carrinho" min="1" value="'+qtd+'"></span>'
            +'        <span class="subtotal">Subtotal: R$ '+subtotal.toFixed(2)+'</span>'
            +'    </div>'
            +'</div>'
        );
    }

    // liga os eventos dos botões/inputs recém-criados
    $('#div_lista_carrinho .bt_remover').click(clicado_remover_item);
    $('#div_lista_carrinho .inp_qtd_carrinho').change(alterado_qtd_item);

    $span_total_itens_carrinho.html(total_itens);
    $span_total_valor_carrinho.html(total_valor.toFixed(2));
}

// Clique na lixeira -> remove o item do array e re-renderiza
function clicado_remover_item()
{
    var item   = $(this).closest('.item_carrinho');
    var indice = Number( item.attr('data-indice') );

    console.log('clicado_remover_item() indice = '+indice);

    arr_carrinho.splice(indice, 1);

    atualiza_local_storage_carrinho();
    ler_carrinho();
}

// Mudou o valor do input de quantidade -> atualiza o array e re-renderiza
function alterado_qtd_item()
{
    var item   = $(this).closest('.item_carrinho');
    var indice = Number( item.attr('data-indice') );
    var nova_qtd = Number( $(this).val() );

    if ( !nova_qtd || nova_qtd <= 0 ){
        nova_qtd = 1;
    }

    console.log('alterado_qtd_item() indice = '+indice+' nova_qtd = '+nova_qtd);

    arr_carrinho[indice].quantidade = nova_qtd;

    atualiza_local_storage_carrinho();
    ler_carrinho();
}