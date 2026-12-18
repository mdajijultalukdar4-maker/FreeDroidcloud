import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, TextInput,
  ScrollView, StyleSheet, StatusBar, Alert
} from "react-native";

const C = {
  bg: "#0B1020", panel: "#151D32", panel2: "#202D49",
  text: "#F4F7FF", muted: "#9AA8C2", blue: "#83A0FF",
  green: "#48D6A0", border: "#2A3856", amber: "#F0BE65"
};

const apps = [
  { name: "App Library", detail: "Browse supported Android apps", icon: "▦" },
  { name: "Games", detail: "Check games compatible with the cloud device", icon: "🎮" },
  { name: "Browser", detail: "Use a browser inside your cloud session", icon: "◎" }
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [url, setUrl] = useState("https://example.com");
  const [status, setStatus] = useState("Cloud server not connected");
  const [running, setRunning] = useState(false);

  function startSession() {
    setStatus("Demo only — cloud backend is not connected yet");
    Alert.alert("Demo mode", "A real 24/7 cloud Android server must be connected before a device can start.");
  }

  function showUnavailable(feature) {
    Alert.alert(feature, "This screen is ready as a prototype. Connect the cloud backend to enable this feature.");
  }

  const nav = ["Home", "Android", "Apps", "Browser", "Account"];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
      <View style={s.header}>
        <View>
          <Text style={s.logo}>FreeDroid <Text style={{color:C.blue}}>Cloud</Text></Text>
          <Text style={s.sub}>Your Android phone in the cloud</Text>
        </View>
        <View style={s.logoBox}><Text style={{color:C.blue,fontWeight:"900"}}>FD</Text></View>
      </View>

      <ScrollView contentContainerStyle={s.body}>
        {tab === "Home" && <>
          <View style={s.hero}>
            <Text style={s.kicker}>YOUR CLOUD DEVICE</Text>
            <Text style={s.heroTitle}>Android, available anywhere.</Text>
            <Text style={s.muted}>A remote Android session designed to keep running on a cloud server when your own phone is offline.</Text>
            <View style={s.statusLine}>
              <View style={[s.dot,{backgroundColor:running?C.green:C.amber}]}/>
              <Text style={s.status}>{running ? "Session requested" : "Not connected"}</Text>
              <Text style={s.demo}>PROTOTYPE</Text>
            </View>
            <TouchableOpacity style={s.primary} onPress={startSession}>
              <Text style={s.primaryText}>Start Cloud Phone  →</Text>
            </TouchableOpacity>
          </View>

          <Text style={s.section}>Cloud features</Text>
          <View style={s.grid}>
            {apps.map((a) => (
              <TouchableOpacity key={a.name} style={s.tile} onPress={() => setTab(a.name === "App Library" || a.name === "Games" ? "Apps" : a.name)}>
                <Text style={s.tileIcon}>{a.icon}</Text>
                <Text style={s.tileTitle}>{a.name}</Text>
                <Text style={s.tileSub}>{a.detail}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={s.card}>
            <Text style={s.cardTitle}>24/7 availability</Text>
            <Text style={s.muted}>The cloud server—not this mobile app—must stay powered on. Continuous access depends on server capacity, maintenance and the service plan.</Text>
          </View>
          <View style={s.card}>
            <Text style={s.cardTitle}>Current status</Text>
            <Text style={s.muted}>{status}</Text>
          </View>
        </>}

        {tab === "Android" && <>
          <Text style={s.pageTitle}>Cloud Android</Text>
          <View style={s.phone}>
            <Text style={s.phoneTop}>9:41  •  Cloud device preview</Text>
            <View style={s.screen}>
              <Text style={{fontSize:48}}>🤖</Text>
              <Text style={s.cardTitle}>Your Android screen</Text>
              <Text style={[s.muted,{textAlign:"center"}]}>A live remote screen will appear here after a cloud Android instance and streaming connection are deployed.</Text>
            </View>
            <View style={s.homeBar}/>
          </View>
          <TouchableOpacity style={s.primary} onPress={startSession}><Text style={s.primaryText}>Connect to device</Text></TouchableOpacity>
        </>}

        {tab === "Apps" && <>
          <Text style={s.pageTitle}>Apps & Games</Text>
          <Text style={s.muted}>Install supported apps inside your remote Android device. Availability depends on device compatibility and app-store licensing.</Text>
          <View style={s.card}>
            <Text style={s.tileIcon}>▦</Text>
            <Text style={s.cardTitle}>App installation</Text>
            <Text style={s.muted}>A verified app catalogue or a properly licensed app store integration will be connected here. This prototype does not download or install APK files.</Text>
            <TouchableOpacity style={s.secondary} onPress={() => showUnavailable("App Library")}><Text style={s.secondaryText}>Open app library</Text></TouchableOpacity>
          </View>
          <View style={s.card}>
            <Text style={s.tileIcon}>🎮</Text>
            <Text style={s.cardTitle}>Cloud gaming</Text>
            <Text style={s.muted}>Games need enough CPU, memory and graphics capacity on the cloud server. Some games may block virtual devices.</Text>
            <TouchableOpacity style={s.secondary} onPress={() => showUnavailable("Games")}><Text style={s.secondaryText}>Browse compatible games</Text></TouchableOpacity>
          </View>
        </>}

        {tab === "Browser" && <>
          <Text style={s.pageTitle}>Cloud Browser</Text>
          <Text style={s.muted}>Enter a website to open it in the browser running on your cloud device.</Text>
          <TextInput value={url} onChangeText={setUrl} autoCapitalize="none" keyboardType="url"
            placeholder="https://example.com" placeholderTextColor={C.muted} style={s.input}/>
          <TouchableOpacity style={s.primary} onPress={() => showUnavailable("Cloud Browser")}><Text style={s.primaryText}>Open in cloud browser</Text></TouchableOpacity>
          <View style={s.card}><Text style={s.cardTitle}>Remote browser preview</Text><Text style={s.muted}>A streamed browser view will appear here when the backend is connected.</Text></View>
        </>}

        {tab === "Account" && <>
          <Text style={s.pageTitle}>Account & plan</Text>
          <View style={s.card}><Text style={s.cardTitle}>Free access</Text><Text style={s.muted}>The public free tier will need fair-use limits, such as session duration, device size and queueing, to share server resources.</Text></View>
          <View style={s.card}><Text style={s.cardTitle}>Privacy & security</Text><Text style={s.muted}>Each user must get an isolated device session. Never store passwords or private files in a shared device image.</Text></View>
        </>}
      </ScrollView>

      <View style={s.nav}>
        {nav.map(n => (
          <TouchableOpacity key={n} onPress={() => setTab(n)} style={[s.navBtn,tab===n&&s.navOn]}>
            <Text style={[s.navLabel,tab===n&&{color:C.text}]}>{n}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg},
  header:{paddingHorizontal:20,paddingTop:12,paddingBottom:15,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  logo:{fontSize:23,fontWeight:"900",color:C.text}, sub:{fontSize:12,color:C.muted,marginTop:3},
  logoBox:{height:42,width:42,borderRadius:14,backgroundColor:C.panel2,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:C.border},
  body:{padding:18,paddingBottom:30},
  hero:{backgroundColor:C.panel,borderRadius:24,padding:21,borderWidth:1,borderColor:C.border},
  kicker:{color:C.blue,fontSize:10,fontWeight:"900",letterSpacing:1.5},
  heroTitle:{color:C.text,fontSize:25,fontWeight:"900",marginTop:10,marginBottom:8},
  muted:{color:C.muted,fontSize:13,lineHeight:20},
  statusLine:{flexDirection:"row",alignItems:"center",marginTop:20,marginBottom:17},
  dot:{height:8,width:8,borderRadius:4,marginRight:8},status:{color:C.text,fontSize:12},
  demo:{marginLeft:"auto",fontSize:9,color:C.amber,borderWidth:1,borderColor:"#715C39",paddingHorizontal:7,paddingVertical:3,borderRadius:6,fontWeight:"900"},
  primary:{backgroundColor:C.blue,padding:16,borderRadius:14,alignItems:"center",marginTop:5},
  primaryText:{color:"#091126",fontWeight:"900",fontSize:14},
  section:{color:C.text,fontSize:17,fontWeight:"900",marginTop:24,marginBottom:12},
  grid:{flexDirection:"row",flexWrap:"wrap",gap:10},
  tile:{width:"48%",backgroundColor:C.panel,borderRadius:17,padding:15,borderWidth:1,borderColor:C.border,minHeight:130},
  tileIcon:{fontSize:25,color:C.blue,marginBottom:10},tileTitle:{color:C.text,fontWeight:"800",fontSize:14},tileSub:{color:C.muted,fontSize:11,lineHeight:17,marginTop:5},
  card:{backgroundColor:C.panel,borderRadius:17,padding:16,marginTop:13,borderWidth:1,borderColor:C.border},
  cardTitle:{color:C.text,fontWeight:"900",fontSize:15,marginBottom:7},
  pageTitle:{color:C.text,fontSize:25,fontWeight:"900",marginBottom:12},
  phone:{height:410,backgroundColor:"#050914",borderRadius:28,borderWidth:5,borderColor:"#39445C",padding:13,marginBottom:17},
  phoneTop:{color:C.text,fontSize:11},screen:{flex:1,alignItems:"center",justifyContent:"center",padding:20,gap:12},
  homeBar:{height:4,width:72,borderRadius:3,backgroundColor:"#AAB3C5",alignSelf:"center",marginTop:8},
  input:{height:52,borderRadius:13,backgroundColor:C.panel,borderWidth:1,borderColor:C.border,color:C.text,paddingHorizontal:14,marginTop:18,marginBottom:12},
  secondary:{borderWidth:1,borderColor:C.blue,borderRadius:11,padding:12,alignItems:"center",marginTop:14},
  secondaryText:{color:C.blue,fontWeight:"800"},
  nav:{flexDirection:"row",justifyContent:"space-around",backgroundColor:C.panel,borderTopWidth:1,borderColor:C.border,paddingVertical:10},
  navBtn:{paddingHorizontal:7,paddingVertical:8,borderRadius:9},navOn:{backgroundColor:C.panel2},
  navLabel:{fontSize:10,color:C.muted,fontWeight:"700"}
});
