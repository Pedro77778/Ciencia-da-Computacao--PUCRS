module tb_mux2x1 (
    output logic a,
    output logic b,
    output logic sel,
    input logic s
);

initial begin
    a = 0;
    b = 1;
    sel = 1;

    #1;
    sel = 0;
    #1;
    sel = 1;


    $display("valor de s:", s);
end

endmodule