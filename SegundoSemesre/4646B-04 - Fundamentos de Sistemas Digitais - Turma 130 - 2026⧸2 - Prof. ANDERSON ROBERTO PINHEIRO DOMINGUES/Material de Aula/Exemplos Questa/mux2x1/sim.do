# limpar o diretório de trabalho
if {[file isdirectory work]} {vdel -all -lib work}
vlib work
vmap work work

# compila o arquivo hdl
vlog -work work mux2x1.sv
vlog -work work tb_mux2x1.sv
vlog -work work top.sv

# roda a simulação
vsim -voptargs=+acc work.top

# esconde alguns erros 
quietly set StdArithNoWarnings 1
quietly set StdVitalGlitchNoWarnings 1

# mostra a forma de onda 
do wave.do
run 10ns
