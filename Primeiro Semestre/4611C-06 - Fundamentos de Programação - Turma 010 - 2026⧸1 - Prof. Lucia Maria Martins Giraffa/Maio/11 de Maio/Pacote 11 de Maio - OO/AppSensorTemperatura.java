public class AppSensorTemperatura
{
    public static void main(String[] args)
    {
        SensorTemperatura sensor = new SensorTemperatura(501);

        System.out.println(sensor);

        sensor.setLocal("Laboratório");
        boolean leitura1 = sensor.registrarTemperatura(24.5);

        System.out.println("Leitura registrada? " + leitura1);
        System.out.println(sensor);

        sensor.ativar();
        boolean leitura2 = sensor.registrarTemperatura(24.5);

        System.out.println("Leitura registrada? " + leitura2);
        System.out.println(sensor);
    }
}