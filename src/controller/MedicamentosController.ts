import medicamentos from "../model/Medicamentos.js";
import type {Request, Response} from "express";

class MedicamentosController extends medicamentos {

    /**
     * Faz a chamada ao modelo para obter a lista de medicamentos e devolve ao cliente
     * 
     * @param req Requisição do cliente
     * @param res Resposta do servidor
     * @returns (200) Lista de todos os medicamentos
     * @returns (500) Erro na consulta
     */

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaMedicamentos: Array<medicamentos> | null = await medicamentos.listarMedicamentos();

            return res.status(200).json(listaMedicamentos);
        } catch (error) {
            console.error(`Erro ao consultar modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de medicamentos." });
        }
    }
}

export default MedicamentosController;