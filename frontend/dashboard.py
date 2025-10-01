import streamlit as st
import requests
import pandas as pd
import os
from streamlit_extras.metric_cards import style_metric_cards

# API_URL = "http://localhost:8001/api/dashboard/patrimonium/kpis/"

environ = os.environ["VITE_DJANGO_BACKEND_URL"] = "/dash/"
print(f'O url raiz do frontend é {environ}')

API_URL = os.getenv('VITE_DJANGO_BACKEND_URL')

st.set_page_config(page_title="Alivee Dashboard", layout="wide")

st.title("Indicadores - Plataforma Alivee")

# --- Carregar dados da API ---
try:
    response = requests.get("https://alivee.com.br/dash/patrimonium/kpis/")
    data = response.json()
except Exception as e:
    st.error(f"Erro ao carregar dados da API: {e}")
    st.stop()

# --- KPIs Executivos ---
st.subheader("Performance de Uso")

cols = st.columns(4)

cols[0].metric("Conversões Diárias", data["executive"]["daily_conversions"])
cols[1].metric("Conversões Semanais", data["executive"]["weekly_conversions"])
cols[2].metric("Conversões Mensais", data["executive"]["monthly_conversions"])
# cols[3].metric("Conversões Totais", data["executive"]["total_conversions"])
# cols[4].metric("ROI", data["executive"]["roi"])

# --- Performance ---
st.subheader("Performance do Sistema")
cols = st.columns(2)

# Erros de duplicidade
cols[0].metric("Duplicidades Evitadas", data["performance"]["duplicate_errors_daily"])
cols[1].metric("Falhas de Conversão", data["performance"]["generic_errors_monthly"])
# cols[1].metric("Duplicidade (Semanal)", data["performance"]["duplicate_errors_weekly"])
# cols[2].metric("Duplicidade (Mensal)", data["performance"]["duplicate_errors_monthly"])
# cols[3]

# Erros genéricos
cols = st.columns(4)
# cols[0].metric("Erros (Diários)", data["performance"]["generic_errors_daily"])
# cols[1].metric("Erros (Semanais)", data["performance"]["generic_errors_weekly"])
# cols[3].metric("Créditos Utilizados", data["performance"]["total_credits_used"])

# --- Retorno Investimento (ROI) ---
# st.subheader("Retorno da Automação")
# cols = st.columns(4)

# cols[0].metric("Economia Total", data["executive"]["economia_total"])
# cols[1].metric("Economia por Tarefa", data["roi_details"]["economia_por_tarefa"])
# cols[2].metric("Conversões no Mês", data["roi_details"]["conversoes_mes"])
# cols[3].metric("Tempo Médio por NFS-e", '20"seg')

# --- Gráfico de Tendência ---
# st.subheader("Tendência de Conversões")
# # Exemplo de gráfico fake (precisa de outro endpoint para histórico detalhado)
# hist_data = pd.DataFrame({
#     "Data": pd.date_range(start="2025-09-01", periods=10, freq="D"),
#     "Conversões": [5, 7, 3, 10, 15, 8, 12, 6, 9, 14]
# })
# st.line_chart(hist_data.set_index("Data"))

# --- Tabela de Erros Detalhados ---
# st.subheader("Análise de Erros")
# cols = st.columns(2)

# Tabela de erros de duplicidade
# with cols[0]:
#     st.write("Erros de Duplicidade")
#     dup_data = {
#         "Período": ["Diário", "Semanal", "Mensal"],
#         "Quantidade": [
#             data["performance"]["duplicate_errors_daily"],
#             data["performance"]["duplicate_errors_weekly"],
#             data["performance"]["duplicate_errors_monthly"]
#         ]
#     }
#     st.dataframe(pd.DataFrame(dup_data))

# # Tabela de erros genéricos
# with cols[1]:
#     st.write("Erros de Processamento")
#     gen_data = {
#         "Período": ["Diário", "Semanal", "Mensal"],
#         "Quantidade": [
#             data["performance"]["generic_errors_daily"],
#             data["performance"]["generic_errors_weekly"],
#             data["performance"]["generic_errors_monthly"]
#         ]
#     }
#     st.dataframe(pd.DataFrame(gen_data))

style_metric_cards()