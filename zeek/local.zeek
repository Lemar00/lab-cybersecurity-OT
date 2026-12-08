@load base/frameworks/notice
@load protocols/modbus
@load protocols/mqtt

redef LogAscii::use_json = F;
redef Log::default_logdir = "/logs";
redef Log::enable_fsync = T;

# Le conteneur capture uniquement le réseau Docker usine-net.
# Le filtre est appliqué dans tcpdump avec 172.20.0.0/24.
