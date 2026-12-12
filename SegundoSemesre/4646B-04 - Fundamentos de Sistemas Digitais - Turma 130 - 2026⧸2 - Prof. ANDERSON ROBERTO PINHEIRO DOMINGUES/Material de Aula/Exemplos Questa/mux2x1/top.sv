module top(

);

logic a;
logic b;
logic s;
logic sel;

tb_mux2x1 meu_tb(
  .a(a), .b(b), 
  .s(s), .sel(sel)
);

mux2x1 meu_mux(
  .a(a), .b(b), 
  .s(s), .sel(sel)
);


endmodule