import React, { useRef, useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  StatusBar,
  BackHandler,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Alert,
  ScrollView,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import RNBlobUtil from "react-native-blob-util";
import DeviceInfo from "react-native-device-info";
import AsyncStorage from "@react-native-async-storage/async-storage";

const HOME_URL = "https://apps.financeflo.com/login";
const API_URL = "https://apps.financeflo.com/api/device-register";
const DEVICE_ID_KEY = "DEVICE_ID";

const App = () => {
  const webRef = useRef<WebView>(null);

  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [webError, setWebError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [deviceId, setDeviceId] = useState<string>("");
  const [refreshing, setRefreshing] = useState(false);
  const [permissionsReady, setPermissionsReady] = useState(false);

  /* ================= DEVICE ID ================= */

  const saveDeviceId = async () => {
    try {
      let id = await AsyncStorage.getItem(DEVICE_ID_KEY);

      if (!id) {
        id = await DeviceInfo.getUniqueId();
        await AsyncStorage.setItem(DEVICE_ID_KEY, id);
      }

      setDeviceId(id);

      const sent = await AsyncStorage.getItem("DEVICE_SENT");
      if (!sent) {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ device_id: id }),
        });
        await AsyncStorage.setItem("DEVICE_SENT", "true");
      }
    } catch (e) {
      console.log("Device error", e);
    }
  };

  /* ================= INIT (NO PERMISSION BLOCKING) ================= */

  useEffect(() => {
    const init = async () => {
      await saveDeviceId();
      setPermissionsReady(true);
    };
    init();
  }, []);

  /* ================= FILE DOWNLOAD ================= */

  const handleFileDownload = async (url: string) => {
    const ext = url.split(".").pop()?.split("?")[0] || "bin";
    const fileName = `file_${Date.now()}.${ext}`;

    RNBlobUtil.config({
      fileCache: true,
      appendExt: ext,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        title: fileName,
        description: "Downloading...",
      },
    })
      .fetch("GET", url)
      .then(() => Alert.alert("Download Complete", fileName))
      .catch(() => Alert.alert("Download Failed"));
  };

  /* ================= NAVIGATION ================= */

  const handleNav = (request: any) => {
    const url = request.url;

    if (/\.(apk|pdf|zip)(\?.*)?$/i.test(url)) {
      handleFileDownload(url);
      return false;
    }

    if (url.startsWith("mailto:") || url.startsWith("tel:")) {
      Linking.openURL(url);
      return false;
    }

    return true;
  };

  /* ================= BACK BUTTON ================= */

  useEffect(() => {
    const backAction = () => {
      if (canGoBack && webRef.current) {
        webRef.current.goBack();
        return true;
      }

      Alert.alert("Exit App", "Do you want to exit?", [
        { text: "Cancel", style: "cancel" },
        { text: "Exit", onPress: () => BackHandler.exitApp() },
      ]);

      return true;
    };

    const handler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => handler.remove();
  }, [canGoBack]);

  /* ================= REFRESH ================= */

  const onRefresh = () => {
    setRefreshing(true);
    webRef.current?.reload();
  };

  const renderWebView = () => (
    <WebView
      key={retryKey}
      ref={webRef}
      source={{ uri: HOME_URL, headers: { "X-DEVICE-ID": deviceId || "" } }}
      originWhitelist={["*"]}
      javaScriptEnabled
      domStorageEnabled
      mixedContentMode="always"
      mediaPlaybackRequiresUserAction={false}
      allowsInlineMediaPlayback
      allowFileAccess
      allowFileAccessFromFileURLs
      allowUniversalAccessFromFileURLs

      /* 🔥 OPTIONAL CAMERA + MIC (NO TYPESCRIPT ERROR) */
      mediaCapturePermissionGrantType="grantIfSameHostElsePrompt"

      startInLoadingState
      injectedJavaScriptBeforeContentLoaded={`window.device_id="${deviceId}"; true;`}
      onLoadStart={() => setLoading(true)}
      onLoadEnd={() => {
        setLoading(false);
        setRefreshing(false);
      }}
      onError={() => {
        setLoading(false);
        setRefreshing(false);
        setWebError(true);
      }}
      onNavigationStateChange={(nav) => setCanGoBack(nav.canGoBack)}
      onShouldStartLoadWithRequest={handleNav}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#0a84ff" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {webError && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>No internet connection</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => {
              setWebError(false);
              setRetryKey((k) => k + 1);
            }}
          >
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {permissionsReady && !webError && (
        <ScrollView
          contentContainerStyle={{ flex: 1 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {renderWebView()}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: { flex: 1 },
  loading: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  loadingText: { marginTop: 10, fontSize: 16, color: "#0a84ff" },
  errorBox: {
    position: "absolute",
    top: "40%",
    alignSelf: "center",
    backgroundColor: "#ff3b30",
    padding: 25,
    borderRadius: 12,
    alignItems: "center",
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 15,
    textAlign: "center",
  },
  retryBtn: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  retryText: { color: "#ff3b30", fontWeight: "bold", fontSize: 16 },
});