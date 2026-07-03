if (
    sessionStorage.getItem("logado") !== "true" &&
    localStorage.getItem("logado") !== "true"
) {
    window.location.href = "login.html";
}

// Variáveis GLOBAIS
var $div_bt_novo;
var $div_lista;

var $div_form_pro;
var $div_titulo;
var $inp_nome;
var $inp_valor;
var $inp_estoque;

// variaveis dos novos campos
var $inp_descricao;
var $inp_peso;
var $inp_garantia;

// variaveis da div que exibe os erros de validação
var $div_msg_erro;

var $div_bt_cancelar;
var $div_bt_excluir;
var $div_bt_salvar;

var indice_clicado;

//  variáveis do modal de compra
var $div_form_compra;
var $div_form_compra_centro;
var $div_titulo_compra;
var $inp_nome_compra;
var $inp_valor_compra;
var $inp_estoque_compra;
var $inp_descricao_compra;
var $inp_peso_compra;
var $inp_garantia_compra;
var $inp_quantidade_compra;
var $div_bt_cancelar_compra;
var $div_bt_add_carrinho;

var indice_compra_clicado;

// var arr_itens = ["Item A", "Item B", "Item C"]; // só string
// com objetos
var arr_itens = [
    { nome:"Maçã" , valor:1.50, estoque: 30 },    
    { nome:"Uva"  , valor:2.75, estoque: 22 }    
]; 
var obj_do_storage = JSON.parse(  localStorage.getItem("banco_dados") );

if( obj_do_storage === null ){
    arr_itens = [];
}
else{
    arr_itens = obj_do_storage
}

// carrega o carrinho salvo no localStorage 
var arr_carrinho = [];
var obj_carrinho_storage = JSON.parse( localStorage.getItem("carrinho") );

if( obj_carrinho_storage === null ){
    arr_carrinho = [];
}
else{
    arr_carrinho = obj_carrinho_storage;
}

$( function() { // Body LIDO :)

    console.log('$(function() {...')

    $div_bt_novo = $('#div_bt_novo');
    $div_lista   = $('#div_lista');

    $div_form_pro       = $('#div_form_pro');
    $div_form_pro_cento = $('#div_form_pro_cento');
    $div_titulo         = $('#div_titulo');
    $inp_nome           = $('#inp_nome');
    $inp_valor          = $('#inp_valor');
    $inp_estoque        = $('#inp_estoque');

    //  inicializa os campos extras e da div de erro
    $inp_descricao = $('#inp_descricao');
    $inp_peso      = $('#inp_peso');
    $inp_garantia  = $('#inp_garantia');
    $div_msg_erro  = $('#div_msg_erro');

    $div_bt_cancelar = $('#div_bt_cancelar');
    $div_bt_excluir  = $('#div_bt_excluir');
    $div_bt_salvar   = $('#div_bt_salvar');

    //  inicializa as referências do modal de compra
    $div_form_compra        = $('#div_form_compra');
    $div_form_compra_centro = $('#div_form_compra_centro');
    $div_titulo_compra      = $('#div_titulo_compra');
    $inp_nome_compra        = $('#inp_nome_compra');
    $inp_valor_compra       = $('#inp_valor_compra');
    $inp_estoque_compra     = $('#inp_estoque_compra');
    $inp_descricao_compra   = $('#inp_descricao_compra');
    $inp_peso_compra        = $('#inp_peso_compra');
    $inp_garantia_compra    = $('#inp_garantia_compra');
    $inp_quantidade_compra  = $('#inp_quantidade_compra');
    $div_bt_cancelar_compra = $('#div_bt_cancelar_compra');
    $div_bt_add_carrinho    = $('#div_bt_add_carrinho');
    
    $div_form_pro.hide();

    $div_bt_novo.click(
        function(){
            console.log('$div_bt_novo.click()');    
            $div_titulo.html('Novo produto');
            $inp_nome.val('');
            $inp_valor.val('');
            $inp_estoque.val('');
            $inp_descricao.val('');
            $inp_peso.val('');
            $inp_garantia.val('');
            mostrar_erro('');
            tela_produto_abrir();
            $div_bt_excluir.hide();
            setTimeout( function(){ $inp_nome.focus();  }, 1000 )
        }
    );

    $div_bt_cancelar.click(
        function(){
            console.log('$div_bt_cancelar.click()')
            tela_produto_fechar();
        }
    );

    $div_bt_excluir.click(
        function(){
            console.log('$div_bt_excluir.click() indice_clicado = '+indice_clicado)
            arr_itens.splice(indice_clicado,1);
            atualiza_local_storage();
            ler_itens();
            tela_produto_fechar();
        }
    );

    $div_bt_salvar.click(
        function(){
            console.log('$div_bt_salvar.click()')

            // chama a validação antes de salvar, só prossegue se não houver erro
            var erro = validar_produto();
            if ( erro !== '' ){
                mostrar_erro(erro); // exibe o erro e interrompe o salvamento
                return;
            }

            var obj = {
                nome      : $inp_nome.val(),
                valor     : $inp_valor.val(),
                estoque   : $inp_estoque.val(),
                descricao : $inp_descricao.val(),
                peso      : $inp_peso.val(),
                garantia  : $inp_garantia.val()
            }
            if ( indice_clicado >= 0 ){
                arr_itens[ indice_clicado ] = obj;
            }
            else{
                arr_itens.push( obj );
            }
            indice_clicado = -1;
            ler_itens();
            tela_produto_fechar();
            atualiza_local_storage();
        }
    );

    // cancelar no modal de compra 
    $div_bt_cancelar_compra.click(
        function(){
            console.log('$div_bt_cancelar_compra.click()')
            tela_compra_fechar();
        }
    );

    //  adiciona o produto ao array do carrinho e grava no localStorage
    $div_bt_add_carrinho.click(
        function(){
            console.log('$div_bt_add_carrinho.click() indice_compra_clicado = '+indice_compra_clicado)

            var qtd = Number( $inp_quantidade_compra.val() );
            if ( !qtd || qtd <= 0 ){
                qtd = 1;
            }

            var produto = arr_itens[ indice_compra_clicado ];

            arr_carrinho.push({
                nome      : produto.nome,
                valor     : produto.valor,
                quantidade: qtd
            });

            atualiza_local_storage_carrinho();
            atualiza_contador_carrinho();
            tela_compra_fechar();
        }
    );

    tela_produto_fechar();
    tela_compra_fechar();         
    ler_itens();
    atualiza_contador_carrinho(); 

}); 


// valida todos os inputs do modal de cadastro.
// Retorna uma string com a mensagem de erro,

function validar_produto()
{
    var nome      = $inp_nome.val().trim();
    var valor     = $inp_valor.val().trim();
    var estoque   = $inp_estoque.val().trim();
    var descricao = $inp_descricao.val().trim();
    var peso      = $inp_peso.val().trim();
    var garantia  = $inp_garantia.val().trim();

    // Nome: obrigatório, não pode ser vazio
    if ( nome.length === 0 ){
        return 'Nome é obrigatório.';
    }

    // Valor: obrigatório, deve ser um número maior que zero
    if ( valor.length === 0 ){
        return 'Valor é obrigatório.';
    }
    if ( isNaN(valor) || Number(valor) <= 0 ){
        return 'Valor deve ser um número maior que zero.';
    }

    // Estoque: obrigatório, deve ser um número inteiro não negativo
    if ( estoque.length === 0 ){
        return 'Estoque é obrigatório.';
    }
    if ( isNaN(estoque) || Number(estoque) < 0 ){
        return 'Estoque deve ser um número maior ou igual a zero.';
    }

    // Descrição: obrigatório, não pode ser vazio
    if ( descricao.length === 0 ){
        return 'Descrição é obrigatória.';
    }

    // Peso: obrigatório, deve ser um número maior que zero
    if ( peso.length === 0 ){
        return 'Peso é obrigatório.';
    }
    if ( isNaN(peso) || Number(peso) <= 0 ){
        return 'Peso deve ser um número maior que zero.';
    }

    // Garantia: obrigatório, não pode ser vazio
    if ( garantia.length === 0 ){
        return 'Garantia é obrigatória.';
    }

    return ''; 
}

// exibe a mensagem de erro na div específica.
// Se msg for '' (vazio) oculta a div.

function mostrar_erro(msg)
{
    if ( msg === '' ){
        $div_msg_erro.hide().html('');
        return;
    }
    $div_msg_erro
        .html(msg)
        .stop(true)   // cancela qualquer fadeOut anterior em andamento
        .show();

    // some sozinha após 3 segundos
    setTimeout( function(){
        $div_msg_erro.fadeOut(600);
    }, 3000 );
}

function atualiza_local_storage(){
    var str_dados = JSON.stringify(arr_itens)
    localStorage.setItem('banco_dados', str_dados);
}

//  grava o carrinho no localStorage 
function atualiza_local_storage_carrinho(){
    var str_dados = JSON.stringify(arr_carrinho)
    localStorage.setItem('carrinho', str_dados);
}

// soma todas as quantidades do carrinho e atualiza o contador na tela
function atualiza_contador_carrinho(){
    var total_itens = 0;
    for (var i=0; i<arr_carrinho.length; i++){
        total_itens += Number(arr_carrinho[i].quantidade);
    }
    $('#span_qtd_carrinho').html( total_itens );
}

function ler_itens()
{
    console.log('ler_itens()');
    // { nome:"Maçã" , valor:1.50, estoque: 30 },  
    $div_lista.html('');
    for (var i=0; i<arr_itens.length; i++) {
        var pro = arr_itens[i];
        $div_lista.append(
             ' <div id="'+i+'" class="item">'
            +'    <div class="nome">'+pro.nome+'</div>'
            +'    <div class="valor">R$ '+pro.valor+'</div>'
            +'    <div class="bt_comprar" title="Comprar">🛒</div>' 
            +'    <div class="estoque">Est: '+pro.estoque+'</div>'
            +'</div>'
        );
    }
    var $itens = $('#div_lista .item');
    $itens.click(clicado_no_item);

    //  liga o evento de comprar de cada item
    var $bts_comprar = $('#div_lista .bt_comprar');
    $bts_comprar.click(clicado_no_bt_comprar);

    $('#div_sub_tit span').html( arr_itens.length);
}


function tela_produto_abrir() {
    var altura_tela  = window.innerHeight
    var largura_tela = window.innerWidth
    var left  = (largura_tela - $div_form_pro_cento.width() ) / 2;
    var top   = (altura_tela  - $div_form_pro_cento.height()) / 3;
    $div_form_pro_cento.css({'top':top, 'left':left });
    $div_form_pro.fadeIn(1000);
}

function tela_produto_fechar() {
    $div_form_pro.hide();
}

function clicado_no_item() 
{
    console.log('clicado_no_item()');
    var item = $(this); // item clicado.
    indice_clicado = Number(item.attr('id'))
    var obj = arr_itens[ indice_clicado ]

    $div_titulo.html('Editar produto');
    $inp_nome.val(obj.nome);
    $inp_valor.val(obj.valor);
    $inp_estoque.val(obj.estoque);
    $inp_descricao.val(obj.descricao);
    $inp_peso.val(obj.peso);
    $inp_garantia.val(obj.garantia);
    mostrar_erro(''); //  limpa erro anterior ao abrir edição
    $div_bt_excluir.show();
    
    tela_produto_abrir()
}

// modal de compra centralizado na tela 
function tela_compra_abrir() {
    var altura_tela  = window.innerHeight
    var largura_tela = window.innerWidth
    var left  = (largura_tela - $div_form_compra_centro.width() ) / 2;
    var top   = (altura_tela  - $div_form_compra_centro.height()) / 3;
    $div_form_compra_centro.css({'top':top, 'left':left });
    $div_form_compra.fadeIn(1000);
}

//  fecha o modal de compra
function tela_compra_fechar() {
    $div_form_compra.hide();
}

//  abre o modal de compra preenchido com os dados do produto clicado
function clicado_no_bt_comprar(e)
{
    // impede que o clique no ícone do carrinho abre o modal
    // de edição do produto, assim ele só abre um ou outro
    e.stopPropagation();

    console.log('clicado_no_bt_comprar()');

    var item   = $(this).closest('.item');
    var indice = Number( item.attr('id') );
    var obj    = arr_itens[ indice ];

    indice_compra_clicado = indice;

    $inp_nome_compra.val(obj.nome);
    $inp_valor_compra.val(obj.valor);
    $inp_estoque_compra.val(obj.estoque);
    $inp_descricao_compra.val(obj.descricao);
    $inp_peso_compra.val(obj.peso);
    $inp_garantia_compra.val(obj.garantia);
    $inp_quantidade_compra.val(1);

    tela_compra_abrir();
}


function clic_para_bt()
{
    console.log('clic_para_bt()');
    // .push(novo valor para o último índice do array)
    var v = $imp_item.val(); 
    if( v.replaceAll(' ','').length == 0 ){
        $div_mensa.html('Valor inválido')
            .css('color', '#70030c')  
            .stop()
            .show();

    }
    else{
        $div_mensa.html('ok')
            .css('color', '#257105')    
            .stop()
            .fadeIn();
        // .push( novo valor no final do Array ) 
        arr_itens.push(v);
    }
    setTimeout( 
        function(){ $div_mensa.fadeOut( 1000 ); }
        , 1000
    )
    $imp_item.val(''); // SETAR
    ler_itens();   
}

function sair() {
    sessionStorage.removeItem("logado");
    localStorage.removeItem("logado");
    window.location.href = "login.html";
}