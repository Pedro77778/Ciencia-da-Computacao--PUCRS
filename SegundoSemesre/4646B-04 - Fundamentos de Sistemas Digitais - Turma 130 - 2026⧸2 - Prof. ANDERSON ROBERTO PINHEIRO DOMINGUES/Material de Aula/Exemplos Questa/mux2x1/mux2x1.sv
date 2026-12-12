module mux2x1 (
    input logic a,
    input logic b,
    input logic sel,
    output logic s
);

//assign s = (~sel) ? a : b;

always_comb begin
    if(sel) begin
        s = b;
    end else begin 
        s = a;
    end 
end

endmodule