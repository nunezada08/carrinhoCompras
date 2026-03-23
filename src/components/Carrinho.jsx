import styles from './Carrinho.module.css';

function Carrinho({ itens = [] }) {
    const valorTotal = itens.reduce((sum, item) => sum + item.preco * item.quantidade, 0);
    const totalAPagar = valorTotal;

    return (
        <div className={styles.containerCarrinho}>
            <h2>🛒 Resumo da Compra</h2>
            <ul className={styles.listaProdutos}>
                {itens.map((item) => {
                    const totalItem = item.preco * item.quantidade;
                    return (
                        <li key={item.id} className={styles.cardItem}>
                            <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />
                            <div className={styles.infoProduto}>
                                <h3>{item.nome}</h3>
                                <p className={styles.precoBox}>R$ {item.preco.toFixed(2)}</p>
                                <p>Quantidade: {item.quantidade}</p>
                                <p>Total: R$ {totalItem.toFixed(2)}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
            <hr className={styles.linhaDivisoria} />

            <div className={styles.totalDiv}>
                <span>Total a Pagar:</span>
                <span className={styles.valorTotal}>R$ {totalAPagar.toFixed(2)}</span>
            </div>
            <button className={styles.botaoFinalizar}>Finalizar Compra</button>
        </div>
    );
}

export default Carrinho;