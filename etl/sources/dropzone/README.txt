# Pasta de Dropzone CSV para o Pipeline ETL (Camada Bronze)
# Qualquer arquivo nomeado como `frames_*.csv` ou `forks_*.csv` colocado nesta pasta
# será ingerido automaticamente ao rodar: python etl/run_pipeline.py
#
# Exemplo de cabeçalho para `frames_custom.csv`:
# id,sku,brand,name,category_style,tube_profile,default_color,default_decal,price_brl,weight_g,stock,material,max_tire_mm,size_ref,stack_mm,reach_mm,head_tube_angle_deg,seat_tube_angle_deg,head_tube_length_mm,seat_tube_length_mm,chainstay_mm,bb_drop_mm,wheelbase_mm,dropped_seatstay_ratio,desc
