from flask import Flask, request, jsonify # type: ignore
from flask_cors import CORS # type: ignore
import pandas as pd
import os

app = Flask(__name__)
CORS(app)  # Permite que o JavaScript envie os dados para cá

ARQUIVO_EXCEL = 'contatos_devsite.xlsx'

@app.route('/enviar-contato', methods=['POST'])
def salvar_contato():
    try:
        dados_recebidos = request.json
        
        # Cria a nova linha mapeando os dados do seu formulário
        novo_registro = pd.DataFrame([{
            'Nome': dados_recebidos.get('Nome'),
            'E-mail': dados_recebidos.get('Email'),
            'WhatsApp': dados_recebidos.get('WhatsApp'),
            'Mensagem': dados_recebidos.get('MensagemTexto')
        }])
        
        # Se a planilha já existir, adiciona no final. Se não, cria uma nova.
        if os.path.exists(ARQUIVO_EXCEL):
            df_existente = pd.read_excel(ARQUIVO_EXCEL)
            df_final = pd.concat([df_existente, novo_registro], ignore_index=True)
        else:
            df_final = novo_registro
            
        df_final.to_excel(ARQUIVO_EXCEL, index=False)
        
        return jsonify({"status": "sucesso", "mensagem": "Dados gravados!"}), 200
        
    except Exception as e:
        return jsonify({"status": "erro", "mensagem": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
