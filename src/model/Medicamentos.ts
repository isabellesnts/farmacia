import {DataBaseModel} from "./DataBaseModel.js";
import type {MedicamentosDTO} from "../interface/MedicamentosDTO.js";

const database = new DataBaseModel().pool;

class Medicamentos {
    private idMedicamento?: number;
    private nome: string;
    private fabricante: string;
    private principioAtivo: string;
    private dataValidade: Date;
    private preco: number;

    /**
     * Construtor da classe Medicamentos
     * @param _idMedicamento ID do medicamento
     * @param _nome Nome do medicamento
     * @param _fabricante Fabricante do medicamento
     * @param _principioAtivo Princípio ativo do medicamento
     * @param _dataValidade Data de validade do medicamento
     * @param _preco Preço do medicamento
     */
    constructor(
        _idMedicamento?: number,
        _nome: string = "",
        _fabricante: string = "",
        _principioAtivo: string = "",
        _dataValidade: Date = new Date(),
        _preco: number = 0
    ) {
        this.idMedicamento = _idMedicamento;
        this.nome = _nome;
        this.fabricante = _fabricante;
        this.principioAtivo = _principioAtivo;
        this.dataValidade = _dataValidade;
        this.preco = _preco;
    }


    /**
     *  Retorna o ID ao medicamento
     * @returns ID do medicamento
     */

    public getIdMedicamento(): number {
        return this.idMedicamento;
    }

    /**
     * Atribui um ID ao medicamento
     * @param _idMedicamento novo ID
        */

    public setIdMedicamento(_idMedicamento: number): void {
        this.idMedicamento = _idMedicamento;
    }

    /**
     * Retorna o nome do medicamento
     * @returns Nome do medicamento
     */
    public getNome(): string {
        return this.nome;
    }
    /**
     * Atribui um nome ao medicamento
     * @param _nome novo nome
     */
    public setNome(nome: string): void {
        this.nome = nome;
    }
    /**
     * Retorna o fabricante do medicamento
     * @returns Fabricante do medicamento
     */
    public getFabricante(): string {
        return this.fabricante;
    }
    /**
     * Atribui um fabricante ao medicamento
     * @param _fabricante novo fabricante
     */
    public setFabricante(fabricante: string): void {
        this.fabricante = fabricante;
    }
    /**
     * Retorna o princípio ativo do medicamento
     * @returns Princípio ativo do medicamento
     */
    public getPrincipioAtivo(): string {
        return this.principioAtivo;
    }

    /**
     * Atribui um princípio ativo ao medicamento
     * @param _principioAtivo novo princípio ativo
     */
    public setPrincipioAtivo(principioAtivo: string): void {
        this.principioAtivo = principioAtivo;
    }
    /**
     * Retorna a data de validade do medicamento
     * @returns Data de validade do medicamento
     */
    public getDataValidade(): Date {
        return this.dataValidade;
    }
    /**
     * Atribui uma data de validade ao medicamento
     * @param _dataValidade nova data de validade
     */
    public setDataValidade(dataValidade: Date): void {
        this.dataValidade = dataValidade;
    }
    /**
     * Retorna o preço do medicamento
     * @returns Preço do medicamento
     */
    public getPreco(): number {
        return this.preco;
    }
    /**
     * Atribui um preço ao medicamento
     * @param _preco novo preço
     */
    public setPreco(preco: number): void {
        this.preco = preco;
    }

    /**
     * Faz a consulta na base de dados e retorna a lista de medicamentos
     * @returns Lista de medicamentos ou null em caso de erro
     */
    static async listarMedicamentos(): Promise<Array<Medicamentos> | null> {
        try {
            let listaMedicamentos: Array<Medicamentos> = [];

            const querySelectMedicamentos = `SELECT * FROM medicamentos;`;

            const respostaBD = await database.query(querySelectMedicamentos);

            respostaBD.rows.forEach((linhaMedicamento: any) => {
                const novoMedicamento = new Medicamentos(
                    medicamentosBD.id_medicamento,
                    medicamentosBD.nome,
                    medicamentosBD.fabricante,
                    medicamentosBD.principio_ativo,
                    medicamentosBD.data_validade,
                    medicamentosBD.preco
                );

            novoMedicamento.setIdMedicamento(linhaMedicamento.id_medicamento);

            listaMedicamentos.push(novoMedicamento);
            });

            return listaMedicamentos;
        } catch (error) {
            console.error(`Erro ao consultar medicamentos no banco de dados. ${error}`);
            return null;
        }
    }

    /**
     * Cadastra um novo medicamento na base de dados
     * @param Medicamento Dados do medicamento a ser cadastrado
     * @returns true se o cadastro for bem sucedido, false caso contrário
     */

    static async cadastrarMedicamento(medicamento: MedicamentosDTO): Promise<boolean> {
        try {
            const queryInsertMedicamento = `
            INSERT INTO medicamentos (nome, fabricante, principio_ativo, data_validade, preco)
            VALUES
            ($1, $2, $3, $4, $5);
            `;

            const respostaBD = await database.query(queryInsertMedicamento, [
                medicamento.nome,
                medicamento.fabricante,
                medicamento.principioAtivo,
                medicamento.dataValidade,
                medicamento.preco
            ]);

            if (respostaBD.rows.length > 0) {

                console.info(`Medicamento cadastrado com sucesso. ID: ${respostaBD.rows[0].id_medicamento}`);
                return true;
            }
            return false;
        } catch (error) {
            console.error(`Erro ao cadastrar medicamento no banco de dados. ${error}`);
            return false;
        }
    }
}

export default Medicamentos;
