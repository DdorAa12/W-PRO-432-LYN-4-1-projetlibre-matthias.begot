using UnityEngine;

public class CameraController : MonoBehaviour
{
    [Header("Références")]
    public Transform target; // L'objet à observer

    [Header("Paramètres de contrôle")]
    public float objectRotationSpeed = 2.0f; // Vitesse de rotation de l'objet (plus simple)
    public float cameraOrbitSpeed = 2.0f; // Vitesse d'orbite de la caméra
    public float zoomSpeed = 5.0f; // Vitesse de zoom
    public float minDistance = 2.0f; // Distance minimum
    public float maxDistance = 20.0f; // Distance maximum

    private Vector3 lastMousePosition;
    private float currentDistance;
    private Vector3 cameraOffset; // Offset de la caméra par rapport au target

    void Start()
    {
        if (target == null)
        {
            Debug.LogError("❌ Aucun objet cible assigné au CameraController ! Glissez l'objet Cuisse dans le champ Target !");
            return;
        }
        else
        {
            Debug.Log("✅ Target assigné : " + target.name);
        }

        // Initialiser l'offset de la caméra
        cameraOffset = transform.position - target.position;
        currentDistance = cameraOffset.magnitude;
        currentDistance = Mathf.Clamp(currentDistance, minDistance, maxDistance);
        
        Debug.Log("🎯 CameraController initialisé - Distance: " + currentDistance);
        Debug.Log("🎮 CONTRÔLES:");
        Debug.Log("   • 🖱️ Clic gauche = ROTATION DE L'OBJET sur lui-même");
        Debug.Log("   • 🖱️ Clic droit = ORBITE de la caméra autour de l'objet");
        Debug.Log("   • 🔍 Molette = Zoom");
    }

    void Update()
    {
        if (target == null) return;

        HandleInput();
    }

    void HandleInput()
    {
        // CLIC GAUCHE : Rotation simple de l'objet sur lui-même
        if (Input.GetMouseButton(0))
        {
            if (Input.GetMouseButtonDown(0))
                Debug.Log("🔄 CLIC GAUCHE → ROTATION OBJET SUR LUI-MÊME");
                
            // Calcul simple du mouvement de souris
            float mouseX = Input.GetAxis("Mouse X") * objectRotationSpeed;
            float mouseY = Input.GetAxis("Mouse Y") * objectRotationSpeed;
            
            // Rotation simple autour des axes Y (horizontal) et X (vertical) 
            // Appliquée LOCALEMENT à l'objet
            target.Rotate(-mouseY, mouseX, 0, Space.Self);
            
            Debug.Log("🔄 Rotation appliquée: X=" + (-mouseY) + " Y=" + mouseX);
        }
        
        // CLIC DROIT : Orbite de la caméra autour de l'objet
        if (Input.GetMouseButton(1))
        {
            if (Input.GetMouseButtonDown(1))
                Debug.Log("🔄 CLIC DROIT → ORBITE CAMÉRA");
                
            // Calcul simple du mouvement de souris
            float mouseX = Input.GetAxis("Mouse X") * cameraOrbitSpeed;
            float mouseY = Input.GetAxis("Mouse Y") * cameraOrbitSpeed;
            
            // Rotation de l'offset caméra autour du target
            // Rotation horizontale (autour de l'axe Y du monde)
            cameraOffset = Quaternion.AngleAxis(mouseX, Vector3.up) * cameraOffset;
            
            // Rotation verticale (autour de l'axe perpendiculaire)
            Vector3 right = Vector3.Cross(cameraOffset, Vector3.up);
            cameraOffset = Quaternion.AngleAxis(-mouseY, right) * cameraOffset;
            
            // Maintenir la distance
            cameraOffset = cameraOffset.normalized * currentDistance;
            
            // Appliquer la nouvelle position de caméra
            transform.position = target.position + cameraOffset;
            transform.LookAt(target.position);
            
            Debug.Log("🔄 Caméra orbitée: mouseX=" + mouseX + " mouseY=" + mouseY);
        }
        
        // MOLETTE : Zoom
        float scroll = Input.GetAxis("Mouse ScrollWheel");
        if (scroll != 0.0f)
        {
            Debug.Log("🔍 Zoom: " + scroll);
            currentDistance -= scroll * zoomSpeed;
            currentDistance = Mathf.Clamp(currentDistance, minDistance, maxDistance);
            
            // Ajuster l'offset pour maintenir la direction mais changer la distance
            cameraOffset = cameraOffset.normalized * currentDistance;
            transform.position = target.position + cameraOffset;
        }
    }
}
