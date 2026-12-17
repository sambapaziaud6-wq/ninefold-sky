using UnityEngine;

namespace Ninefold
{
    public class RegionZone : MonoBehaviour
    {
        public string regionName;
        void OnTriggerEnter(Collider other)
        {
            if (other.GetComponent<PlayerController>() == null || GameManager.I.Life == null) return;
            bool isNew = System.Array.IndexOf(GameManager.I.Life.regionsFound, regionName) < 0;
            GameManager.I.Life.AddRegion(regionName);
            FindFirstObjectByType<GameUI>()?.ShowRegion(regionName, isNew);
        }
    }
}
